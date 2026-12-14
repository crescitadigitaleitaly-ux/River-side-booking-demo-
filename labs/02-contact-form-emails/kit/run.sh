#!/bin/bash
# run a lab script without the agent proxy (lab hosts are local)
env -u HTTPS_PROXY -u HTTP_PROXY -u https_proxy -u http_proxy -u ALL_PROXY -u all_proxy node "$@"
