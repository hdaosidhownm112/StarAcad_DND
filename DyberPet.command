#!/bin/bash
cd "$(dirname "$0")"
cd files/DyberPet
DYLD_LIBRARY_PATH="/opt/homebrew/opt/expat/lib" python3 run_DyberPet.py
