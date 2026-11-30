# 🎯 Test Otomasyonu - Araçlar & Workflow Rehberi

## 1️⃣ **YEREL TEST ÇALIŞTIRLARI** (Bilgisayarınızda)

### Senaryonuz: APK'nız var, emülatörde test etmek istiyorsunuz

```
┌─────────────────────────────────────────┐
│   Bilgisayarınız                        │
├─────────────────────────────────────────┤
│ ✅ Emulator          (Android)          │
│ ✅ Appium Server     (Test Controller)  │
│ ✅ npm Monitor       (Real-time View)   │
└─────────────────────────────────────────┘
```

### **Araçlar & Komutlar:**

#### **Araç 1: Android Emulator** 🎮
```bash
# Emulator'ü başlat
npm run emulator:start

# VEYA manuel
emulator -avd Pixel_4_API_30
```
**Ne yapar?** Android cihaz simülasyonu
**Ne gerekir?** Android SDK

---

#### **Araç 2: Appium Server** 🤖
```bash
# Appium'u başlat
npm run appium:start

# VEYA manuel
appium --port 4723
```
**Ne yapar?** Test komutlarını emulator'e gönderir
**Ne gerekir?** Node.js + Appium

---

#### **Araç 3: Test Monitor (Önerilen)** 📊
```bash
# Tüm testleri izle
npm run monitor

# Spesifik test izle
npm run monitor:tc001   # TC-001
npm run monitor:tc002   # TC-002
npm run monitor:tc003   # TC-003
```
**Ne yapar?** 
- Pre-flight checks (Emulator/Appium/APK kontrol)
- Testleri çalıştırır
- Real-time output gösterir
- Screenshots/videos toplar

---

#### **Araç 4: ADB (Android Debug Bridge)** 🔗
```bash
# APK yükle
adb install -r ./obilet.apk

# Cihazları listele
adb devices

# Logs'ı izle
adb logcat | grep obilet

# Screenshot al
adb shell screencap -p /sdcard/screen.png

# Uygulamayı başlat
adb shell am start -n com.obilet.mobile/.MainActivity
```

---

### **📱 Yerel Test Workflow (İdeal Akış)**

**Step 1: 3 Terminal Açın**

**Terminal 1 - Emulator Başlat:**
```bash
npm run emulator:start
# Çıktı: Emulator penceresi açılır
```

**Terminal 2 - Appium Server:**
```bash
npm run appium:start
# Çıktı: [Appium] Server listening on http://127.0.0.1:4723
```

**Terminal 3 - Test Monitor:**
```bash
# Önce APK yükle (bir kez)
adb install -r ./obilet.apk

# Sonra testleri çalıştır
npm run monitor

# Çıktı: Real-time test progress + screenshots + video
```

---

## 2️⃣ **GITHUB ACTIONS WORKFLOW** (Push olduğunda otomatik)

### Senaryonuz: Push yaptığınızda testler otomatik çalışsın

```
┌──────────────────────────────────────┐
│   GitHub Repository                  │
├──────────────────────────────────────┤
│  git push                            │
│    ↓                                 │
│  GitHub Actions Trigger              │
│    ↓                                 │
│  Workflow Çalışır (macos-latest)    │
│    ↓                                 │
│  ✅ Emulator + Appium + Tests       │
│    ↓                                 │
│  Artifacts (screenshots/videos)      │
│    ↓                                 │
│  PR Comment + Report                 │
└──────────────────────────────────────┘
```

### **Workflow Dosyası:**
```
.github/workflows/mobile-android-tests.yml
```

### **Nasıl Tetiklenir:**

**Otomatik:**
```bash
git push origin main
# Workflow otomatik çalışır
```

**Manual (GitHub UI'dan):**
1. Repository → Actions
2. "Mobile Test Automation" seçin
3. "Run workflow" butonuna tıklayın
4. Test case seçin (opsiyonel)
5. Run

**Manual (Command Line):**
```bash
gh workflow run mobile-android-tests.yml \
  -R kaderaslan-2/qa-automation \
  --ref main
```

### **GitHub Actions Output:**

```
Artifacts:
├── mobile-test-results/
│   ├── screenshots/      ← Tüm ekran görüntüleri
│   ├── videos/           ← Video kayıtları
│   ├── logs/             ← Device logları
│   └── report.html       ← HTML raporu
```

---

## 3️⃣ **CLOUD AUTOMATION** (GitHub Automation)

### Senaryonuz: Scheduled/Event-based otomasyonlar

**Problem:** Repo public olduğu için Cloud Automation oluşturamıyoruz
**Çözüm:** GitHub Actions kullanıyoruz (aynı işi yapar)

---

## 🎓 **Karar Ağacı: Hangi Toolu Kullanmalı?**

```
       TEST ÇALIŞTIRMAK İSTİYORUM
                 ↓
        ┌────────┴────────┐
        ↓                 ↓
   YERİL Mİ?         CI/CD Mİ?
   (Bilgisayar)      (Push otomatik)
        ↓                 ↓
   NPM MONITOR      GITHUB ACTIONS
        ↓                 ↓
   ┌────┴───────┐    ┌────┴────────┐
   ↓            ↓    ↓             ↓
  CLI        Web UI  Auto Push    Manual Run
 $ npm run   Actions tab          gh workflow run
 monitor      
```

---

## 📋 **Quick Reference - Komutlar**

### **Yerel (Local)**
```bash
# Setup
npm install
npm run setup:local

# Emulator
npm run emulator:start
npm run emulator:list

# Server
npm run appium:start

# Tests
npm run test:android           # Tüm testler
npm run test:android:watch     # Watch modunda
npm run monitor                # Monitored
npm run monitor:tc001          # Spesifik test

# Utilities
adb devices                    # Cihazları listele
adb install -r app.apk         # APK yükle
adb logcat                     # Logs
adb shell screencap ...        # Screenshot
```

### **GitHub Actions**
```bash
# Web UI: Actions → Mobile Test Automation → Run workflow

# CLI
gh workflow run mobile-android-tests.yml -R owner/repo --ref main

# Rapor
https://github.com/owner/repo/actions
```

---

## 🔧 **Araçlar Özet Tablosu**

| Araç | Kullanım | Komut | Çıktı |
|------|----------|-------|-------|
| **Emulator** | APK test | `emulator -avd ...` | GUI window |
| **Appium** | Test control | `appium --port 4723` | Server 4723 |
| **npm Monitor** | Local izleme | `npm run monitor` | Real-time output |
| **Jest** | Test runner | `npm run test:android` | Test results |
| **GitHub Actions** | CI/CD | Push / Manual | Artifacts |
| **ADB** | Device control | `adb ...` | Device commands |

---

## 💡 **Öneriler**

### **Geliştirme Sırasında (Development):**
```bash
npm run monitor:tc001  # Spesifik test
npm run test:android:watch  # Değişiklikleri izle
```

### **PR Gönderirken (Pull Request):**
```bash
git push origin feature-branch
# GitHub Actions otomatik çalışır
# → Artifacts → PR comment
```

### **Production (Release):**
```bash
# GitHub Actions'da scheduled runs
# Schedule: Her gün 00:00 UTC
```

---

## 🚀 **Recommended Workflow**

**Gün 1: Setup**
```bash
./setup-local-tests.sh
npm install
```

**Gün 2+: Test Loop**
```bash
# Terminal 1
npm run emulator:start

# Terminal 2
npm run appium:start

# Terminal 3
npm run monitor
```

**PR Göndermek:**
```bash
git commit -m "..."
git push origin main
# ✅ GitHub Actions otomatik çalışır
```

---

**Hangi araçla başlamak istersiniz?** 🚀

✨ **En Kolay:** `npm run monitor`
📊 **En Otomatik:** Push → GitHub Actions
🔧 **En Kontrollü:** Manual emulator + Appium + test

