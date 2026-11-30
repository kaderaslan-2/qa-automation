# QA Automation - E2E Test Suite + Mobile Testing

Kapsamlı End-to-End test otomasyonu ve Android mobile test projesi.

## 🎯 Özellikler

### **Web Testing**
- ✅ **UI Tests**: Playwright ile tarayıcı tabanlı testler
- ✅ **API Tests**: REST API entegrasyon testleri
- ✅ **Cross-Browser**: Chrome, Firefox, Safari
- ✅ **CI/CD Integration**: GitHub Actions

### **Mobile Testing** 📱
- ✅ **Android Tests**: Appium + WebDriverIO ile native app testleri
- ✅ **Screen Recordings**: Her test için video kaydı
- ✅ **Screenshots**: Hata ve önemli adımlarda otomatik ekran görüntüsü
- ✅ **Emulator**: Android emülatörde otomatik test çalıştırma
- ✅ **10+ Test Cases**: Obilet uygulamasının tam satın alma akışı

## 📦 Kurulum

### Gereksinimler
- Node.js 18+
- npm veya yarn
- Android SDK (mobile tests için)
- Appium Server (mobile tests için)

### Adım 1: Bağımlılıkları Yükle
```bash
npm install
```

### Adım 2: Playwright Tarayıcılarını Kur
```bash
npx playwright install
```

### Adım 3: Android Setup (Mobile Tests için)
```bash
# Android SDK Tools'u kur
# macOS:
brew install android-sdk

# Android emulator oluştur
emulator -avd Pixel_4_API_30

# Appium Server başlat
npm run appium:start
```

## 🚀 Testleri Çalıştırmak

### **Web Testleri**
```bash
# Tüm web testlerini çalıştır
npm run test:all

# Sadece UI testleri
npm run test:ui

# Sadece API testleri
npm run test:api

# Debug modunda
npm run test:debug

# Raporu görüntüle
npm run report
```

### **Mobile Testleri** 📱
```bash
# Android emulator başlat (opsiyonel)
npm run emulator:start

# Appium server başlat
npm run appium:start

# Tüm mobile testleri çalıştır
npm run test:android

# Spesifik test çalıştır (örn: TC-001)
npm run test:android -- --testNamePattern="TC-001"

# Verbose modda (detaylı log)
npm run test:android -- --verbose
```

## 📁 Proje Yapısı

```
qa-automation/
├── tests/
│   ├── ui/                              # UI testleri
│   │   └── auth.spec.ts
│   ├── api/                             # API testleri
│   │   └── api.test.js
│   └── mobile/                          # Mobile testleri
│       ├── appium.setup.ts              # Appium setup ve helper'lar
│       └── testCases/
│           └── obilet.test.ts           # Obilet app test cases
├── .github/
│   └── workflows/
│       ├── e2e-tests.yml                # Web test workflow
│       └── mobile-android-tests.yml     # Mobile test workflow
├── jest.config.js                       # Jest yapılandırması
├── playwright.config.ts                 # Playwright yapılandırması
├── package.json
└── README.md
```

## 📱 Mobile Test Cases (Obilet)

### **TC-001**: Uygulamayı Aç ve Ana Sayfayı Doğrula
- Uygulama başlatılır
- Ana sayfanın başarıyla yüklenip yüklenmediği doğrulanır
- **Çıktı**: Screenshot

### **TC-002**: Şehirler Arası Bilet Ara
- İstanbul → Ankara arasında bilet aranır
- Arama sonuçları kontrol edilir
- **Çıktı**: Screenshots + Video

### **TC-003**: Bilet Seçimi ve Fiyat Kontrolü
- Bilet seçilir
- Fiyat formatı doğrulanır
- Otur seçim ekranına geçilir
- **Çıktı**: Screenshots

### **TC-004**: Otur Seçimi (Window Seat)
- Pencere tarafı koltuğu seçilir
- Seçim doğrulanır
- **Çıktı**: Screenshots

### **TC-005**: Yolcu Bilgileri Girişi
- Ad, Kimlik No, Telefon, E-posta girilir
- Bilgiler doğrulanır
- Ödeme ekranına geçilir
- **Çıktı**: Screenshots

### **TC-006**: Ödeme Ekranı - Fiyat Özeti
- Bilet fiyatı doğrulanır
- Vergi hesaplaması kontrol edilir
- Toplam tutar doğrulanır
- **Çıktı**: Screenshot

### **TC-007**: Ödeme Yöntemi Seçimi
- Kredi kartı seçilir
- Kart bilgileri girilir
- **Çıktı**: Screenshots

### **TC-008**: Ödeme Başarısı ve Bilet Onayı
- Başarı mesajı doğrulanır
- Referans numarası kaydedilir
- Bilet detayları kontrol edilir
- **Çıktı**: Screenshots

### **TC-009**: Bilet İptal İşlemi
- My Tickets bölümüne gidilir
- Bilet iptal edilir
- **Çıktı**: Screenshots + Video

### **TC-010**: Hata İşleme - Geçersiz Kimlik Numarası
- Geçersiz kimlik numarası girilir
- Hata mesajı kontrol edilir
- **Çıktı**: Screenshots

## 🔄 GitHub Actions Workflows

### **E2E Test Workflow** (`.github/workflows/e2e-tests.yml`)
Tetikleyiciler:
- Push: `main` ve `develop` branch'lerine
- Pull Request: `main` ve `develop` branch'lerine
- Schedule: Her gün 00:00 UTC
- Manual: GitHub UI'dan

Çıktılar:
- HTML test raporu
- Screenshots ve videolar (hata durumunda)
- PR yorumu

### **Mobile Test Workflow** (`.github/workflows/mobile-android-tests.yml`)
Tetikleyiciler:
- Push: `main` ve `develop` branch'lerine
- Pull Request: `main` ve `develop` branch'lerine
- Manual: GitHub UI'dan (spesifik test case seçeneği)

Çıktılar:
- Tüm ekran görüntüleri
- Video kayıtları
- Device logları
- Test raporu

## 📊 Test Raporları

### Web Tests
- `playwright-report/index.html` - Detaylı test raporu
- Screenshots: Başarısız testlerde otomatik kaydedilir
- Videos: Başarısız testlerde otomatik kaydedilir

### Mobile Tests
- `mobile-results/screenshots/` - Tüm test adımlarının ekran görüntüleri
- `mobile-results/videos/` - Her test case'in video kaydı
- `mobile-results/logs/` - Device logları
- `mobile-results/report.html` - HTML test raporu

## 🔧 Yapılandırma

### Playwright Ayarları
`playwright.config.ts` dosyasında:
- Tarayıcılar (Chrome, Firefox, Safari)
- Paralel çalıştırma
- Timeout değerleri
- Screenshots ve video seçenekleri

### Appium/WebDriverIO Ayarları
`tests/mobile/appium.setup.ts` dosyasında:
- Device capabilities
- App paketi bilgileri
- Automation engine (UiAutomator2)

## 📝 Test Yazma

### Web Test Örneği
```typescript
import { test, expect } from '@playwright/test';

test('should login', async ({ page }) => {
  await page.goto('https://example.com/login');
  await page.fill('input[name="email"]', 'user@example.com');
  await page.fill('input[name="password"]', 'password');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('https://example.com/dashboard');
});
```

### Mobile Test Örneği
```typescript
import { initializeDriver, takeScreenshot } from '../appium.setup';

test('TC-XXX: Test Adı', async () => {
  const driver = await initializeDriver();
  
  // Element bul ve tıkla
  const element = await driver.$('id=com.app:id/button_id');
  await element.click();
  
  // Screenshot al
  await takeScreenshot(driver, 'step-name');
  
  await driver.deleteSession();
});
```

## 🐛 Troubleshooting

### Appium Sorunu
```bash
# Appium'u temizle ve yeniden başlat
npm install -g appium appium-uiautomator2-driver
npm run appium:start
```

### Emulator Sorunu
```bash
# Emulator'ü yeniden başlat
emulator -avd Pixel_4_API_30 -wipe-data
```

### APK Yükleme
```bash
# Manual APK yükle
adb install -r path/to/obilet.apk
```

## 📚 Referanslar

- [Playwright Docs](https://playwright.dev)
- [WebDriverIO Docs](https://webdriver.io)
- [Appium Docs](https://appium.io)
- [Jest Documentation](https://jestjs.io)

---

**Happy Testing!** 🧪📱

# Test dosyaları yüklendi ✅
