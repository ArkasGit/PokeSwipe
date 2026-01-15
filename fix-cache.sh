#!/bin/bash

# Script to fix RCTEventEmitter registration error
# Run this script to clear all caches and rebuild

echo "Clearing Metro bundler cache..."
rm -rf /tmp/metro-* 2>/dev/null
rm -rf /tmp/haste-* 2>/dev/null
rm -rf $TMPDIR/metro-* 2>/dev/null
rm -rf $TMPDIR/haste-* 2>/dev/null

echo "Clearing watchman cache..."
watchman watch-del-all 2>/dev/null || echo "Watchman not installed, skipping..."

echo "Clearing Android build cache..."
cd android
./gradlew clean
cd ..

echo "Clearing React Native cache..."
rm -rf node_modules/.cache 2>/dev/null

echo "Done! Now run:"
echo "1. npm start -- --reset-cache"
echo "2. In another terminal: npm run android"
