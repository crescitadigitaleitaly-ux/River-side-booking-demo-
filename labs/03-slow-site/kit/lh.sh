#!/bin/bash
# usage: lh.sh <label> <url> [desktop]
L=$1; U=$2; PRESET=""; [ "$3" = desktop ] && PRESET="--preset=desktop"
export CHROME_PATH=/opt/pw-browsers/chromium/chrome-linux/chrome
[ -x $CHROME_PATH ] || export CHROME_PATH=$(ls /opt/pw-browsers/chromium*/chrome-linux*/chrome | head -1)
env -u HTTPS_PROXY -u HTTP_PROXY -u https_proxy -u http_proxy -u ALL_PROXY -u all_proxy \
 node node_modules/lighthouse/cli/index.js "$U" $PRESET --quiet --only-categories=performance \
 --chrome-flags="--headless=new --no-sandbox --ignore-certificate-errors --no-proxy-server --host-resolver-rules='MAP riverside.example 127.0.0.1, MAP api.socialfeed.example 127.0.0.1'" \
 --output=json --output=html --output-path=lh/$L >/dev/null 2>lh/$L.err
if grep -q "Runtime error" lh/$L.err; then sleep 2; exec "$0" "$@"; fi
node -e "const r=require('./lh/$L.report.json');const a=r.audits;const g=k=>a[k].numericValue;console.log('$L',Math.round(r.categories.performance.score*100),'FCP',(g('first-contentful-paint')/1000).toFixed(1),'LCP',(g('largest-contentful-paint')/1000).toFixed(1),'TBT',Math.round(g('total-blocking-time')),'CLS',g('cumulative-layout-shift').toFixed(3),'TTFB',Math.round(g('server-response-time')),'SI',(g('speed-index')/1000).toFixed(1),'KB',Math.round(g('total-byte-weight')/1024),'req',a['network-requests'].details.items.length)"
