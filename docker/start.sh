#!/bin/sh
set -e

echo "Running migrations..."
cd /usr/src/app/db-migrations
npm run migrate

echo "Starting application..."
cd /usr/src/app/apps/server/dist/src
exec node main "$@"