import { jest } from '@jest/globals';
import * as path from 'path';
import { FrontendMiddleware } from './FrontendMiddleware';

describe('FrontendMiddleware', () => {
  const middleware = new FrontendMiddleware();

  it('should block directory traversal attempts', () => {
    expect(middleware.resolvePath('/../../../etc/passwd')).toBeNull();
    expect(middleware.resolvePath('/..%2f..%2fetc/passwd')).toBeNull();
    expect(middleware.resolvePath('/valid/../../secret.js')).toBeNull();
    expect(middleware.resolvePath('/file%00.js')).toBeNull();
    expect(middleware.resolvePath('/%E0%A4%A')).toBeNull();
  });

  it('should resolve valid asset paths inside build directory', () => {
    const resolved = middleware.resolvePath('/favicon.png');
    expect(resolved).not.toBeNull();
    expect(resolved?.endsWith(path.join('ui', 'build', 'favicon.png'))).toBe(
      true,
    );
  });

  it('should skip API and auth routes', async () => {
    const next = jest.fn();
    const res = {
      status: jest.fn().mockReturnThis(),
      send: jest.fn(),
      sendFile: jest.fn(),
    } as any;

    await middleware.use({ path: '/api/bean' } as any, res, next);
    await middleware.use({ path: '/auth/login' } as any, res, next);

    expect(next).toHaveBeenCalledTimes(2);
    expect(res.sendFile).not.toHaveBeenCalled();
  });

  it('should return 403 for traversal static asset requests', async () => {
    const next = jest.fn();
    const res = {
      status: jest.fn().mockReturnThis(),
      send: jest.fn(),
      sendFile: jest.fn(),
    } as any;

    await middleware.use({ path: '/../../etc/passwd.js' } as any, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.sendFile).not.toHaveBeenCalled();
  });
});
