#!/usr/bin/env bash
# Copies the built @taleemsquare/widgets CDN bundle into the plugin and adds licence banners.
set -euo pipefail
SRC=/home/claude/w/k12-learning-tools/packages/widgets/dist/cdn
DST=/home/claude/w/wp-plugin/plugin/taleemsquare-learning-widgets/assets/js
rm -rf "$DST/chunks" "$DST/taleemsquare-widgets.js"; mkdir -p "$DST/chunks"
banner_main='/*! @taleemsquare/widgets 0.1.0 | MIT License | Copyright (c) TaleemSquare | https://github.com/taleemsquare/k12-learning-tools | Bundles @taleemsquare/math-engine, assessment, curriculum, english-tools, worksheet-generator and report-generator (MIT; educational content CC BY 4.0). Third-party notices: see licenses.txt in the plugin root. */'
banner_pdf='/*! pdf-lib 1.17.1 (c) Andrew Dillon, MIT | pako 1.0.11 (c) Vitaly Puzrin and Andrei Tuputcyn, MIT AND Zlib | @pdf-lib/upng 1.0.1 (c) Photopea, MIT | @pdf-lib/standard-fonts 1.0.0 (c) Andrew Dillon, MIT. See licenses.txt in the plugin root. Loaded only when a visitor downloads a PDF. */'
banner_html='/*! @taleemsquare/widgets 0.1.0 | MIT License | Copyright (c) TaleemSquare */'
{ echo "$banner_main"; cat "$SRC/taleemsquare-widgets.js"; } > "$DST/taleemsquare-widgets.js"
for f in "$SRC"/chunks/*.js; do
  b=$(basename "$f")
  case "$b" in render-pdf-*) bn="$banner_pdf";; *) bn="$banner_html";; esac
  { echo "$bn"; cat "$f"; } > "$DST/chunks/$b"
done
ls -la "$DST" "$DST/chunks"
