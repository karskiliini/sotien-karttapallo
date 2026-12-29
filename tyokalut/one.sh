#!/bin/bash
y=$1; node_modules/.bin/mapshaper hb/$y.json -clean -each 'o=(SUBJECTO||PARTOF||NAME||""),n=(NAME||"")' -dissolve n,o -simplify 17% weighted keep-shapes -clean -filter-islands min-area=120km2 -o s/$y.json format=topojson quantization=36000 >/dev/null 2>&1 || echo fail $y
