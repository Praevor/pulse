#!/bin/sh
set -e

echo "Migrating db..."
./node_modules/.bin/drizzle-kit migrate

echo "Starting..."
exec node build