# 📱 Yerel Android Emülatörde Test Çalıştırma Rehberi

Bu rehberde Obilet APK'sını yerel emülatörde test edeceğiz.

## ✅ Gereksinimler

- **macOS**: Android Studio veya Android SDK
- **Linux**: Android Studio veya Android SDK
- **Windows**: Android Studio + WSL2 veya native Android SDK
- **Node.js**: 18 veya üzeri
- **RAM**: En az 8GB (emulator için 4GB gerekir)
- **Disk**: 10GB boş alan

## 🔧 Kurulum (İlk Defa)

### **Adım 1: Android SDK Kur**

**macOS:**
```bash
brew install android-sdk
# veya Android Studio'yu yükleyin
```

**Linux:**
```bash
# Android Studio yükleyin: https://developer.android.com/studio
# veya command-line tools'ı yükleyin
```

**Windows:**
Android Studio'yu yükleyin: https://developer.android.com/studio

### **Adım 2: Environment Variable'ları Ayarla**

Terminale şunu ekle (`~/.bashrc`, `~/.zshrc`, veya `~/.bash_profile`):

```bash
export ANDROID_SDK_ROOT=$HOME/Library/Android/sdk  # macOS
# veya
export ANDROID_SDK_ROOT=/home/username/Android/Sdk  # Linux
# veya
export ANDROID_SDK_ROOT="C:/Users/username/AppData/Local/Android/Sdk"  # Windows
```

Sonra:
```bash
source ~/.zshrc  # veya ilgili shell dosya
```

### **Adım 3: Android Virtual Device (AVD) Oluştur**

```bash
# API 30 image'ini indir
sdkmanager "system-images;android;30;google_apis"

# Emulator oluştur
avdmanager create avd \
  -n Pixel_4_API_30 \
  -k "system-images;android;30;google_apis" \
  -d "Pixel 4"

# Parametreler:
# -n: Device adı (değiştirebilirsiniz)
# -k: System image (Android 11, Google APIs)
# -d: Device profili (Pixel 4)
```

Mevcut AVD'leri görüntüle:
```bash
emulator -list-avds
```

---

## 🚀 Test Çalıştırma (Her Defa)

### **Yöntem 1: Manuel Adımlar (Öğrenmek İçin)**

**Terminal 1 - Emulator'ü Başlat:**
```bash
emulator -avd Pixel_4_API_30
```

Emulator başladığını görmek:
```bash
adb devices
# Output:
# List of attached devices
# emulator-5554          device
```

**Terminal 2 - APK'yı Yükle:**
```bash
# Obilet APK'sını yükle
adb install -r ./path/to/obilet.apk

# Yükleme durumunu kontrol et
adb shell pm list packages | grep obilet
```

**Terminal 3 - Appium Server'ı Başlat:**
```bash
appium --port 4723
```

Output:
```
[Appium] Server listening on http://127.0.0.1:4723
[Appium] Allow CORS for any origin
```

**Terminal 4 - Test'i Çalıştır:**
```bash
# Tüm testleri çalıştır
npm run test:android

# Spesifik test (TC-001)
npm run test:android -- --testNamePattern="TC-001"

# Verbose modda (detaylı log)
npm run test:android -- --verbose

# Watch modunda (değişikliği izle)
npm run test:android -- --watch
```

### **Yöntem 2: Otomatik Scriptler (Önerilen)**

**Adım 1: Setup Script'ini Çalıştır (İlk defa):**
```bash
chmod +x setup-local-tests.sh
./setup-local-tests.sh
```

**Adım 2: Testleri Çalıştır:**
```bash
npm run test:android
```

---

## 🎥 Emulator Ekranını Görmek

### **Seçenek 1: Emulator Penceresini Aç (Otomatik)**
Emulator başladığında GUI penceresi otomatik açılır.

### **Seçenek 2: ADB Screenshot Almak**
```bash
# Single screenshot
adb shell screencap -p /sdcard/screenshot.png
adb pull /sdcard/screenshot.png ./screenshot.png

# Video kayıt
adb shell screenrecord /sdcard/video.mp4 --time-limit=30
adb pull /sdcard/video.mp4 ./video.mp4
```

### **Seçenek 3: Android Studio Emulator Control**
Android Studio açıp `AVD Manager` → emulator sağ tıkla → "Show on Map"

---

## 📱 APK Dosyasını Yüklemek

### **Kendi APK'nızı Kullanmak**

```bash
# APK'yı kopyalayın
cp /path/to/your/obilet.apk ./

# Emulator'de yükleyin
adb install -r ./obilet.apk

# Başlatın
adb shell am start -n com.obilet.mobile/.MainActivity
```

### **APK İnfo Kontrol**

```bash
# Yüklü uygulamaları listele
adb shell pm list packages | grep obilet

# APK versiyonunu kontrol et
adb shell dumpsys package com.obilet.mobile | grep version

# APK boyutunu kontrol et
adb shell du -sh /data/app/com.obilet.mobile*
```

---

## 🔍 Test İzleme (Real-time)

### **Logs İzle:**
```bash
# Tüm logs
adb logcat

# Sadece Obilet logları
adb logcat | grep obilet

# Errors & Warnings
adb logcat *:E *:W

# Kaydet
adb logcat > emulator.log
```

### **Test Sonuçlarını İzle:**
```bash
# Terminal'de pytest output'unu izle
npm run test:android -- --verbose

# JSON raporu oluştur
npm run test:android -- --json > test-results.json
```

### **Video + Screenshots:**
```bash
# Testler tamamlandıktan sonra
ls -la screenshots/      # Tüm screenshots
ls -la videos/          # Tüm videos
```

---

## 🛠️ Troubleshooting

### **Problem: "emulator: command not found"**
```bash
# ANDROID_SDK_ROOT kontrol et
echo $ANDROID_SDK_ROOT

# Yoksa path ekle
export PATH=$PATH:$ANDROID_SDK_ROOT/emulator:$ANDROID_SDK_ROOT/platform-tools
```

### **Problem: Emulator çok yavaş**
```bash
# KVM/Hypervisor'ı enable et (Linux)
kvm-ok

# Emulator parametrelerini optimize et
emulator -avd Pixel_4_API_30 -accel on -memory 2048
```

### **Problem: "adb: command not found"**
```bash
export PATH=$PATH:$ANDROID_SDK_ROOT/platform-tools
```

### **Problem: Appium "Cannot find app"**
`tests/mobile/appium.setup.ts` dosyasında kontrol et:
```typescript
app: '/path/to/obilet.apk',  // Tam dosya yolunu yazın
```

### **Problem: Test timeout**
`tests/mobile/appium.setup.ts`'de timeout'u artır:
```typescript
newCommandTimeout: 240,  // 4 dakika
```

---

## 📊 Test Raporu Görüntülemek

Testler bittikten sonra:

```bash
# Screenshots'ı aç
open screenshots/

# Videos'u aç
open videos/

# HTML raporu aç
open mobile-results/report.html
```

---

## ⏱️ Hızlı Referans

| Komut | Açıklama |
|-------|----------|
| `emulator -avd Pixel_4_API_30` | Emulator başlat |
| `adb devices` | Bağlı cihazları listele |
| `adb install -r app.apk` | APK yükle |
| `appium --port 4723` | Appium server başlat |
| `npm run test:android` | Tüm testleri çalıştır |
| `adb logcat` | Logs'ları izle |
| `adb shell screencap -p /sdcard/screen.png` | Screenshot al |

---

## 🎓 Örnek: Tam Test Akışı

```bash
# Terminal 1: Emulator
emulator -avd Pixel_4_API_30

# Terminal 2: APK yükle (Emulator başladıktan 30 sn sonra)
adb install -r ./obilet.apk

# Terminal 3: Appium
appium --port 4723

# Terminal 4: Testleri çalıştır
npm run test:android -- --testNamePattern="TC-001"

# Terminal 5: Logs'ı izle
adb logcat | grep obilet
```

---

## 📞 Support

Sorularınız varsa:
- [Appium Docs](https://appium.io/docs/en/latest/)
- [Android Emulator Docs](https://developer.android.com/studio/run/emulator)
- [WebDriverIO Docs](https://webdriver.io)

---

**Happy Testing!** 🚀📱
