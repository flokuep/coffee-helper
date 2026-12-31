import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { readFile } from 'fs/promises';
import * as path from 'path';

const ALLOWED_EXTENSIONS = new Set([
  '.js',
  '.mjs',
  '.ico',
  '.css',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.woff2',
  '.woff',
  '.ttf',
  '.svg',
  '.json',
]);

@Injectable()
export class FrontendMiddleware implements NestMiddleware {
  private readonly buildDir: string;

  constructor() {
    const baseDir =
      typeof __dirname !== 'undefined'
        ? path.resolve(__dirname, '../../../../ui/build')
        : path.resolve(process.cwd(), '../ui/build');
    this.buildDir = baseDir;
  }

  resolvePath(requestPath: string): string | null {
    let decodedPath: string;
    try {
      decodedPath = decodeURIComponent(requestPath);
    } catch {
      return null;
    }

    if (decodedPath.includes('\0')) {
      return null;
    }

    const relativePath = decodedPath.replace(/^\/+/, '');
    const resolvedPath = path.resolve(this.buildDir, relativePath);

    if (
      resolvedPath !== this.buildDir &&
      !resolvedPath.startsWith(this.buildDir + path.sep)
    ) {
      return null;
    }

    return resolvedPath;
  }

  async use(req: Request, res: Response, next: NextFunction) {
    // NestJS forRoutes('*path') mounts middleware at the matched prefix,
    // so req.path is '/' while req.baseUrl contains the actual request path.
    const rawPath = req.baseUrl || req.path || '/';
    const requestPath = rawPath.split('?')[0];

    if (
      requestPath === '/api' ||
      requestPath === '/api-json' ||
      requestPath === '/api-yaml' ||
      requestPath.startsWith('/api/') ||
      requestPath.startsWith('/auth/')
    ) {
      return next();
    }

    const ext = path.extname(requestPath).toLowerCase();
    if (ext && ALLOWED_EXTENSIONS.has(ext)) {
      const filePath = this.resolvePath(requestPath);
      const allowedRoot = this.buildDir + path.sep;
      if (!filePath || !filePath.startsWith(allowedRoot)) {
        return res.status(403).send('Forbidden');
      }
      return res.sendFile(filePath, { dotfiles: 'deny' }, (err) => {
        if (err && !res.headersSent) {
          res.status(404).send('Not Found');
        }
      });
    }

    try {
      const indexPath = path.join(this.buildDir, 'index.html');
      const html = await readFile(indexPath, 'utf-8');
      res.type('text/html').header('Cache-Control', 'no-store').send(html);
    } catch {
      next();
    }
  }
}
