#!/bin/sh
set -e

cd /app/myapp

checksum_file=".deps_checksum"
inputs="package.json"
if [ -f package-lock.json ]; then
  inputs="$inputs package-lock.json"
fi

current_checksum="$(cksum $inputs | awk '{print $1}' | tr '\n' ' ')"
stored_checksum=""
if [ -f "$checksum_file" ]; then
  stored_checksum="$(cat "$checksum_file")"
fi

if [ ! -d node_modules ] || [ "$current_checksum" != "$stored_checksum" ]; then
  echo "[entrypoint] deps changed or missing, running npm install"
  npm install
  echo "$current_checksum" > "$checksum_file"
fi

exec ./node_modules/.bin/pm2-runtime start ./bin/www.ts \
  --interpreter ./node_modules/.bin/tsx \
  --watch
