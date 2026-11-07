#!/bin/bash
# Assembles the single-file app. Run from the repository root:  bash build.sh
cd "$(dirname "$0")"
mkdir -p dist
JS="curriculum.js content.js content2.js gen.js genfr.js genma.js glyphs.js nodes.js engine.js art.js act.js voicekey.js ui_core.js voice.js courses_fr.js courses_ma.js courses_hist.js courses_books.js courses_docs.js ui_views.js profiles_ui.js courses_ui.js ui_parent.js"
{
echo '<title>Safari CP</title>'
echo '<meta name="claude:viewport-fit-sides" content="cover">'
echo '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
echo '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Baloo+2:wght@500;600;700&family=Caveat:wght@600&display=swap">'
echo '<style>'; cat src/style.css src/app.css; echo '</style>'
echo '<div id="app"></div>'
echo '<script>'; [ -f dist/voicedata.js ] && cat dist/voicedata.js; for f in $JS; do cat src/$f; echo; done; echo 'voiceInit();startApp();'; echo '</script>'
} > dist/page.html
{
echo '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
cat dist/page.html
echo '</head><body></body></html>'
} > dist/test.html
ls -la dist
