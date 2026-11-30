#!/bin/bash

# Local Android Test Setup Script
# Bu script yerel ortamda emülatör ve Appium'u kurar

set -e

echo "🔧 Android Test Ortamı Kurulumu"
echo "=================================="

# 1. Node dependencies
echo "📦 Adım 1: Node bağımlılıklarını yükleniyor..."
npm install

echo "✅ Node bağımlılıkları yüklendi"
echo ""

# 2. Android SDK Check
echo "🔍 Adım 2: Android SDK kontrol ediliyor..."
if [ -z "$ANDROID_SDK_ROOT" ]; then
    echo "⚠️  ANDROID_SDK_ROOT ayarlanmamış"
    echo "macOS: brew install android-sdk"
    echo "Linux: Android Studio yükleyin veya SDKManager kullanın"
    echo "Windows: Android Studio yükleyin"
    exit 1
fi

echo "✅ Android SDK bulundu: $ANDROID_SDK_ROOT"
echo ""

# 3. Appium
echo "📱 Adım 3: Appium yükleniyor..."
npm install -g appium appium-uiautomator2-driver

echo "✅ Appium yüklendi"
echo ""

# 4. Emulator listele
echo "🎮 Adım 4: Mevcut emülatörleri listeleniyor..."
$ANDROID_SDK_ROOT/emulator/emulator -list-avds

echo ""
echo "✅ Kurulum tamamlandı!"
echo ""
echo "📝 Sonraki Adımlar:"
echo "1. Emulator başlat: npm run emulator:start"
echo "2. Appium Server başlat: npm run appium:start"
echo "3. Testleri çalıştır: npm run test:android"
