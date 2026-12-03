#!/bin/sh
# The fixture app becomes the run's working directory. The run cannot reach npm, so the package's source stands in
# for an installed @aisgroup/design.
here=$(cd "$(dirname "$0")" && pwd)
cp -R "$here/app/." .
mkdir -p node_modules/@aisgroup
cp -R "$here/../../../packages/design" node_modules/@aisgroup/design
