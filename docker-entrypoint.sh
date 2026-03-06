#!/bin/sh
set -e

cd /app/myapp

if [ ! -x node_modules/.bin/pm2-runtime ]; then
  echo "[entrypoint] node_modules missing, running npm install"
  npm install
fi

exec ./node_modules/.bin/pm2-runtime start ./bin/www.ts \
  --interpreter ./node_modules/.bin/tsx \
  --watch
