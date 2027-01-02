#!/bin/sh
# يجهّز نسخة التجربة (كل شي مفتوح) في مجلد: sh tools/try_build.sh <مجلد>
cp -r *.js *.css *.html *.png *.webmanifest fonts shots vo sfx bg "$1"/ && sed -i 's#<script src="game.js#<script src="try.js"></script><script src="game.js#' "$1/index.html"
