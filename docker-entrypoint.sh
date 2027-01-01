#!/bin/sh
set -e

npm install

ionic serve --host=0.0.0.0 --port=8100
