#!/bin/bash
# run a kit script without the sandbox proxy (lab hosts are local)
unset HTTP_PROXY HTTPS_PROXY http_proxy https_proxy ALL_PROXY all_proxy
export LAB_ADMIN_PASS=$(cat /home/user/lab04/.adminpass)
exec node "$@"
