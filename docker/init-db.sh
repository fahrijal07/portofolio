#!/bin/sh
# Dijalankan SEKALI saat `docker build`: membuat datadir MariaDB, lalu memuat skema.
set -eu
SOCK=/run/mysqld/mysqld.sock

mkdir -p /run/mysqld /var/lib/mysql
rm -rf /var/lib/mysql/*
chown -R mysql:mysql /run/mysqld /var/lib/mysql

mariadb-install-db --user=mysql --datadir=/var/lib/mysql \
  --auth-root-authentication-method=socket --skip-test-db >/dev/null

mariadbd --user=mysql --skip-networking --socket="$SOCK" &
pid=$!

i=0
until mariadb-admin --socket="$SOCK" ping --silent 2>/dev/null; do
  i=$((i + 1)); [ "$i" -gt 60 ] && { echo "MariaDB gagal start saat build" >&2; exit 1; }
  sleep 1
done

mariadb --socket="$SOCK" < "${SCHEMA:-/docker/schema.sql}"
mariadb-admin --socket="$SOCK" shutdown
wait "$pid" || true
echo "Skema database berhasil dimuat."
