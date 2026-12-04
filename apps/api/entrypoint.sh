#!/bin/sh
set -eu
if [ "$(id -u)" = "0" ]; then
  db_dir="$(dirname "${DATABASE_PATH:-/app/data/cuidado-pet.sqlite}")"
  mkdir -p "$db_dir"
  chown node:node "$db_dir"
  exec su-exec node "$@"
fi
exec "$@"
