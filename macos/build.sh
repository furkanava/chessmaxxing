#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
dest="${CHESSMAXXING_DEST:-$PWD/dist}"
mkdir -p "$dest"
stage=$(mktemp -d)
trap 'rm -r "$stage"' EXIT
app="$stage/Chessmaxxing.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"
cp macos/Info.plist "$app/Contents/"
cp macos/AppIcon.icns "$app/Contents/Resources/"
cp -R web "$app/Contents/Resources/Web"
xcrun swiftc -swift-version 6 -target "$(uname -m)-apple-macosx14.0" -O macos/main.swift -o "$app/Contents/MacOS/Chessmaxxing"
codesign --force --sign - "$app"
codesign --verify --strict "$app"
ditto "$app" "$dest/Chessmaxxing.app"
codesign --verify --strict "$dest/Chessmaxxing.app"
echo "$dest/Chessmaxxing.app"
