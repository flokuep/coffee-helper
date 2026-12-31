# Build stage
FROM node:26-slim AS build
WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/server/package.json ./apps/server/package.json
COPY apps/ui/package.json ./apps/ui/package.json

RUN npm install -g pnpm@12 && npm cache clean --force && pnpm install --frozen-lockfile

COPY apps ./apps
RUN pnpm build

# Migration dependencies stage
FROM node:26-slim AS migrations
WORKDIR /usr/src/app/db-migrations

COPY docker/package.json docker/package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Production stage
FROM node:26-slim AS production
WORKDIR /usr/src/app
ENV NODE_ENV=production

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/server/package.json ./apps/server/package.json
COPY apps/ui/package.json ./apps/ui/package.json

RUN npm install -g pnpm@12 && npm cache clean --force && pnpm install --prod --frozen-lockfile

COPY --from=build /usr/src/app/apps/server/dist ./apps/server/dist
COPY --from=build /usr/src/app/apps/ui/build ./apps/ui/build
COPY --from=migrations /usr/src/app/db-migrations/node_modules ./db-migrations/node_modules
COPY apps/server/drizzle ./db-migrations/drizzle
COPY docker/package.json docker/drizzle.config.js docker/start.sh ./db-migrations/

RUN chmod +x ./db-migrations/start.sh && chown -R node:node /usr/src/app

USER node

EXPOSE 3000

CMD ["/bin/sh", "/usr/src/app/db-migrations/start.sh"]