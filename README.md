# QA Automation - E2E Test Suite

Kapsamlı End-to-End test otomasyonu projesi.

## 🎯 Özellikler

- ✅ **UI Tests**: Playwright ile tarayıcı tabanlı testler
- ✅ **API Tests**: REST API entegrasyon testleri
- ✅ **Cross-Browser**: Chrome, Firefox, Safari
- ✅ **CI/CD Entegration**: GitHub Actions
- ✅ **Screenshots & Videos**: Hata durumunda otomatik kayıt
- ✅ **HTML Reports**: Detaylı test raporları

## 📦 Kurulum

```bash
npm install
npx playwright install
```

## 🚀 Testleri Çalıştırmak

```bash
# Tüm testleri çalıştır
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

## 📁 Proje Yapısı

```
qa-automation/
├── tests/
│   ├── ui/              # UI testleri
│   │   └── auth.spec.ts
│   └── api/             # API testleri
│       └── api.test.js
├── .github/
│   └── workflows/
│       └── e2e-tests.yml # GitHub Actions workflow
├── playwright.config.ts
├── package.json
└── README.md
```

## 🔄 GitHub Actions Workflow

Otomatik olarak çalışacak tetikleyiciler:

- 📌 Push: `main` ve `develop` branch'lerine
- 📌 Pull Request: `main` ve `develop` branch'lerine
- 📌 Zamanlanmış: Her gün 00:00 UTC
- 📌 Manual: GitHub UI'dan manuel çalıştırma

## 📊 Test Raporları

Her çalıştırmadan sonra:
- `playwright-report/` dizininde HTML rapor oluşturulur
- Screenshots ve videolar saklanır
- PR'da otomatik sonuç yorumu eklenir

## 🛠️ Yapılandırma

`playwright.config.ts` dosyasında ayarlanabilir:
- Tarayıcılar (Chrome, Firefox, Safari)
- Paralel çalıştırma
- Timeout değerleri
- Screenshots ve video seçenekleri

## 📝 Test Yazma

Yeni test dosyası oluşturun: `tests/ui/feature.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

test('should do something', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example');
});
```

---

**Happy Testing!** 🧪
# Test dosyaları yüklendi ✅
