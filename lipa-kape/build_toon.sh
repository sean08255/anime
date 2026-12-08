#!/bin/bash
# toon.js = kit/toonbase.js + kit/rick.js + kit/rick_ext.js + lipa_cast.js (up to `export const CAST`)
cd "$(dirname "$0")"
{ cat kit/toonbase.js; echo; cat kit/rick.js; echo; cat kit/rick_ext.js; echo; sed '/^export const CAST/,$d' lipa_cast.js; } > web/toon.js
echo wrote web/toon.js
