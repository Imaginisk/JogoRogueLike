#!/bin/bash
# Monta dist/index.html (online, three por CDN) e dist/VeuDasCinzas.html (arquivo único, funciona sem internet)
cd "$(dirname "$0")" && mkdir -p dist && python3 tools/build.py
