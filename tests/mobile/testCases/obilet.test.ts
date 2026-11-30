import { initializeDriver, takeScreenshot, startVideoRecording, stopVideoRecording } from '../appium.setup';

describe('Obilet - Bilet Satın Alma', () => {
  let driver: any;

  beforeAll(async () => {
    driver = await initializeDriver();
  });

  afterAll(async () => {
    if (driver) {
      await driver.deleteSession();
    }
  });

  test('TC-001: Uygulamayı aç ve ana sayfayı doğrula', async () => {
    await startVideoRecording(driver);
    
    // Ekran kaydını başlat
    await driver.pause(2000);
    
    // Ana sayfanın yüklenip yüklenmediğini doğrula
    const homeTitle = await driver.$('id=com.obilet.mobile:id/home_title');
    expect(homeTitle).toBeDefined();
    
    // Screenshot al
    await takeScreenshot(driver, 'TC-001-home-page');
    
    await stopVideoRecording(driver, 'TC-001-open-app');
  });

  test('TC-002: Şehirler arası bilet ara (İstanbul → Ankara)', async () => {
    await startVideoRecording(driver);
    
    // "Nereden" alanına tıkla
    const fromField = await driver.$('id=com.obilet.mobile:id/from_city');
    await fromField.click();
    await takeScreenshot(driver, 'TC-002-select-from-city');
    
    // İstanbul seç
    const istanbul = await driver.$('xpath=//android.widget.TextView[@text="İstanbul"]');
    await istanbul.click();
    await takeScreenshot(driver, 'TC-002-istanbul-selected');
    
    // "Nereye" alanına tıkla
    const toField = await driver.$('id=com.obilet.mobile:id/to_city');
    await toField.click();
    await takeScreenshot(driver, 'TC-002-select-to-city');
    
    // Ankara seç
    const ankara = await driver.$('xpath=//android.widget.TextView[@text="Ankara"]');
    await ankara.click();
    await takeScreenshot(driver, 'TC-002-ankara-selected');
    
    // Ara butonuna tıkla
    const searchBtn = await driver.$('id=com.obilet.mobile:id/search_button');
    await searchBtn.click();
    
    // Sonuçları doğrula
    await driver.pause(3000);
    await takeScreenshot(driver, 'TC-002-search-results');
    
    const results = await driver.$('id=com.obilet.mobile:id/results_list');
    expect(results).toBeDefined();
    
    await stopVideoRecording(driver, 'TC-002-search-ticket');
  });

  test('TC-003: Bilet seçimi ve fiyat kontrolü', async () => {
    await startVideoRecording(driver);
    
    // İlk bilet seçeneğini seç
    const firstTicket = await driver.$('id=com.obilet.mobile:id/ticket_item_0');
    await firstTicket.click();
    await takeScreenshot(driver, 'TC-003-ticket-selected');
    
    // Fiyat bilgisini doğrula
    const priceElement = await driver.$('id=com.obilet.mobile:id/ticket_price');
    const price = await priceElement.getText();
    console.log(`Bilet Fiyatı: ${price}`);
    expect(price).toMatch(/₺\d+/);
    
    await takeScreenshot(driver, 'TC-003-price-verification');
    
    // Otur seçimi ekranına git
    const continueBtn = await driver.$('id=com.obilet.mobile:id/continue_button');
    await continueBtn.click();
    
    await driver.pause(2000);
    await takeScreenshot(driver, 'TC-003-seat-selection');
    
    await stopVideoRecording(driver, 'TC-003-select-ticket');
  });

  test('TC-004: Otur seçimi (Window seat)', async () => {
    await startVideoRecording(driver);
    
    // Pencere tarafı koltuğu seç
    const windowSeat = await driver.$('xpath=//android.widget.ImageView[@content-desc="Window Seat 1A"]');
    await windowSeat.click();
    await takeScreenshot(driver, 'TC-004-window-seat-selected');
    
    // Seçilen koltuk bilgisini doğrula
    const seatInfo = await driver.$('id=com.obilet.mobile:id/selected_seat_info');
    const seatText = await seatInfo.getText();
    expect(seatText).toContain('1A');
    
    await takeScreenshot(driver, 'TC-004-seat-confirmed');
    
    // Devam Et
    const continueBtn = await driver.$('id=com.obilet.mobile:id/continue_button');
    await continueBtn.click();
    
    await driver.pause(2000);
    await takeScreenshot(driver, 'TC-004-passenger-info');
    
    await stopVideoRecording(driver, 'TC-004-select-seat');
  });

  test('TC-005: Yolcu bilgileri girişi', async () => {
    await startVideoRecording(driver);
    
    // Ad alanına bilgi gir
    const nameField = await driver.$('id=com.obilet.mobile:id/passenger_name');
    await nameField.click();
    await nameField.clearValue();
    await nameField.setValue('Ahmet Yılmaz');
    await takeScreenshot(driver, 'TC-005-name-entered');
    
    // Kimlik No alanı
    const idField = await driver.$('id=com.obilet.mobile:id/passenger_id');
    await idField.click();
    await idField.clearValue();
    await idField.setValue('12345678901');
    await takeScreenshot(driver, 'TC-005-id-entered');
    
    // Telefon alanı
    const phoneField = await driver.$('id=com.obilet.mobile:id/passenger_phone');
    await phoneField.click();
    await phoneField.clearValue();
    await phoneField.setValue('05551234567');
    await takeScreenshot(driver, 'TC-005-phone-entered');
    
    // E-posta alanı
    const emailField = await driver.$('id=com.obilet.mobile:id/passenger_email');
    await emailField.click();
    await emailField.clearValue();
    await emailField.setValue('ahmet@example.com');
    await takeScreenshot(driver, 'TC-005-email-entered');
    
    // Devam Et
    const continueBtn = await driver.$('id=com.obilet.mobile:id/continue_button');
    await continueBtn.click();
    
    await driver.pause(2000);
    await takeScreenshot(driver, 'TC-005-payment-screen');
    
    await stopVideoRecording(driver, 'TC-005-enter-passenger-info');
  });

  test('TC-006: Ödeme ekranı - Fiyat özeti kontrolü', async () => {
    await startVideoRecording(driver);
    
    // Bilet fiyatı
    const ticketPrice = await driver.$('id=com.obilet.mobile:id/price_ticket');
    const ticket = await ticketPrice.getText();
    console.log(`Bilet Tutarı: ${ticket}`);
    
    // Vergi
    const taxPrice = await driver.$('id=com.obilet.mobile:id/price_tax');
    const tax = await taxPrice.getText();
    console.log(`Vergi: ${tax}`);
    
    // Toplam fiyat
    const totalPrice = await driver.$('id=com.obilet.mobile:id/price_total');
    const total = await totalPrice.getText();
    console.log(`Toplam: ${total}`);
    
    await takeScreenshot(driver, 'TC-006-payment-summary');
    
    // Fiyat formatını doğrula
    expect(total).toMatch(/₺\d+/);
    
    await stopVideoRecording(driver, 'TC-006-verify-payment');
  });

  test('TC-007: Ödeme yöntemi seçimi', async () => {
    await startVideoRecording(driver);
    
    // Kredi kartı seçeneği
    const creditCardOption = await driver.$('id=com.obilet.mobile:id/payment_credit_card');
    await creditCardOption.click();
    await takeScreenshot(driver, 'TC-007-credit-card-selected');
    
    // Kart sahibi adı
    const cardholderName = await driver.$('id=com.obilet.mobile:id/cardholder_name');
    await cardholderName.click();
    await cardholderName.setValue('Ahmet Yılmaz');
    
    // Kart numarası
    const cardNumber = await driver.$('id=com.obilet.mobile:id/card_number');
    await cardNumber.click();
    await cardNumber.setValue('4532015112830366');
    
    // Son Kullanma Tarihi
    const expiry = await driver.$('id=com.obilet.mobile:id/card_expiry');
    await expiry.click();
    await expiry.setValue('12/26');
    
    // CVV
    const cvv = await driver.$('id=com.obilet.mobile:id/card_cvv');
    await cvv.click();
    await cvv.setValue('123');
    
    await takeScreenshot(driver, 'TC-007-payment-info-entered');
    
    // Ödeme Yap butonu
    const paymentBtn = await driver.$('id=com.obilet.mobile:id/payment_button');
    await paymentBtn.click();
    
    await driver.pause(3000);
    await takeScreenshot(driver, 'TC-007-payment-processing');
    
    await stopVideoRecording(driver, 'TC-007-select-payment-method');
  });

  test('TC-008: Ödeme başarısı ve bilet onayı', async () => {
    await startVideoRecording(driver);
    
    // Başarı mesajını doğrula
    const successMessage = await driver.$('id=com.obilet.mobile:id/success_message');
    const message = await successMessage.getText();
    expect(message).toContain('Biletiniz başarıyla satın alındı');
    
    await takeScreenshot(driver, 'TC-008-payment-success');
    
    // Bilet referans numarası
    const refNumber = await driver.$('id=com.obilet.mobile:id/reference_number');
    const ref = await refNumber.getText();
    console.log(`Referans Numarası: ${ref}`);
    expect(ref).toMatch(/[A-Z0-9]{6,}/);
    
    await takeScreenshot(driver, 'TC-008-reference-number');
    
    // Bilet detaylarını doğrula
    const ticketDetails = await driver.$('id=com.obilet.mobile:id/ticket_details');
    expect(ticketDetails).toBeDefined();
    
    await takeScreenshot(driver, 'TC-008-ticket-details');
    
    // Ana sayfaya dön
    const homeBtn = await driver.$('id=com.obilet.mobile:id/home_button');
    await homeBtn.click();
    
    await driver.pause(2000);
    await takeScreenshot(driver, 'TC-008-back-home');
    
    await stopVideoRecording(driver, 'TC-008-payment-success');
  });

  test('TC-009: Bilet iptal işlemi', async () => {
    await startVideoRecording(driver);
    
    // Profil/My Tickets bölümüne git
    const myTicketsTab = await driver.$('id=com.obilet.mobile:id/my_tickets_tab');
    await myTicketsTab.click();
    
    await driver.pause(1000);
    await takeScreenshot(driver, 'TC-009-my-tickets');
    
    // Son satın alınan bileti seç
    const latestTicket = await driver.$('xpath=//android.widget.LinearLayout[1][@resource-id="com.obilet.mobile:id/ticket_item"]');
    await latestTicket.click();
    
    await takeScreenshot(driver, 'TC-009-ticket-details-open');
    
    // İptal Et butonu
    const cancelBtn = await driver.$('id=com.obilet.mobile:id/cancel_button');
    await cancelBtn.click();
    
    await driver.pause(1000);
    await takeScreenshot(driver, 'TC-009-cancel-confirmation');
    
    // İptal işlemini onayla
    const confirmCancelBtn = await driver.$('id=com.obilet.mobile:id/confirm_cancel_button');
    await confirmCancelBtn.click();
    
    await driver.pause(2000);
    await takeScreenshot(driver, 'TC-009-cancel-success');
    
    await stopVideoRecording(driver, 'TC-009-cancel-ticket');
  });

  test('TC-010: Hata işleme - Geçersiz kimlik numarası', async () => {
    await startVideoRecording(driver);
    
    // Yeni arama yap
    const searchNewBtn = await driver.$('id=com.obilet.mobile:id/search_new_button');
    await searchNewBtn.click();
    
    // Tekrar ara (İstanbul → Ankara)
    const fromField = await driver.$('id=com.obilet.mobile:id/from_city');
    await fromField.click();
    const istanbul = await driver.$('xpath=//android.widget.TextView[@text="İstanbul"]');
    await istanbul.click();
    
    const toField = await driver.$('id=com.obilet.mobile:id/to_city');
    await toField.click();
    const ankara = await driver.$('xpath=//android.widget.TextView[@text="Ankara"]');
    await ankara.click();
    
    const searchBtn = await driver.$('id=com.obilet.mobile:id/search_button');
    await searchBtn.click();
    
    await driver.pause(2000);
    
    // İlk bileti seç
    const firstTicket = await driver.$('id=com.obilet.mobile:id/ticket_item_0');
    await firstTicket.click();
    
    const continueBtn = await driver.$('id=com.obilet.mobile:id/continue_button');
    await continueBtn.click();
    
    await driver.pause(1000);
    
    // Koltuk seç
    const seat = await driver.$('xpath=//android.widget.ImageView[@content-desc="Window Seat 1A"]');
    await seat.click();
    
    await continueBtn.click();
    
    await driver.pause(1000);
    
    // Geçersiz kimlik numarası gir
    const idField = await driver.$('id=com.obilet.mobile:id/passenger_id');
    await idField.click();
    await idField.setValue('00000000000');
    
    await takeScreenshot(driver, 'TC-010-invalid-id-entered');
    
    // Devam Et'e tıkla
    const continueBtn2 = await driver.$('id=com.obilet.mobile:id/continue_button');
    await continueBtn2.click();
    
    await driver.pause(1000);
    
    // Hata mesajını doğrula
    const errorMessage = await driver.$('id=com.obilet.mobile:id/error_message');
    const error = await errorMessage.getText();
    expect(error).toContain('Geçersiz');
    
    await takeScreenshot(driver, 'TC-010-error-message');
    
    await stopVideoRecording(driver, 'TC-010-error-handling');
  });
});
