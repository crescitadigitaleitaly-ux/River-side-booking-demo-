#!/bin/bash
# 10-minute post-fix check: every 2 minutes send one wp_mail through the fixed site and count failures
start=$(grep -c "sendmail: not found" /var/log/apache2/error.log); ok=0; fail=0
for i in 1 2 3 4 5; do
  r=$(wp --allow-root --path=/var/www/rfh eval 'echo wp_mail("reception@riverside.example","[Lab check] post-fix send '$i'","Automatic check.")?"ok":"fail";' 2>/dev/null)
  [ "$r" = ok ] && ok=$((ok+1)) || fail=$((fail+1)); sleep 120
done
end=$(grep -c "sendmail: not found" /var/log/apache2/error.log)
got=$(curl -s --noproxy '*' "http://127.0.0.1:8025/api/v1/search?query=subject:%22Lab%20check%22" | python3 -c "import sys,json;print(json.load(sys.stdin)['messages_count'])")
echo "- $(date -u +%H:%M:%S) Post-fix check (10 minutes): 5 test sends every 2 minutes, $ok ok / $fail failed, $got arrived in the test inbox; new 'sendmail: not found' lines in the server error log: $((end-start))." >> /home/user/lab02/lab-log.md
