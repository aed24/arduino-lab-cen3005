# Arduino Lab — CEN3005 pratik projeleri

Microprocessors and Microcontrollers dersinin Arduino lab kılavuzundaki 8 proje: tam kod, bağlantılar, delik delik breadboard yerleşimi, kontrol adımları ve “Try this” çözümleri.

## İçerik

| Proje | Ne yapar | Klasör |
|---|---|---|
| P1 · Gece lambası | Oda karardığında kendi kendine yanan, butonla tüm sistemi açıp kapatan bir lamba. | [`P1_NightLamp`](P1_NightLamp/) |
| P2 · Seviye çubuğu | Potansiyometrenin konumunu üç LED'lik bir çubukta göster, butonla çubuğu dondur. | [`P2_LevelBar`](P2_LevelBar/) |
| P3 · Yaya geçidi | Yaya butona bastığında karşıya geçmesine izin veren trafik ışığı. | [`P3_PedestrianCrossing`](P3_PedestrianCrossing/) |
| P4 · Kutu alarmı | Karanlık bir kutunun kapağı açılıp sensöre ışık geldiğinde çalan alarm. | [`P4_BoxAlarm`](P4_BoxAlarm/) |
| P5 · Hedef sayacı | Buton basışlarını üç LED'de ikilik sayı olarak say; potla seçilen hedefe ulaşınca haber ver. | [`P5_TargetCounter`](P5_TargetCounter/) |
| P6 · Otopark bariyeri | Servo ile bariyer: buton açar, potla ayarlanan süre sonra kendi kendine kapanır. | [`P6_ParkingBarrier`](P6_ParkingBarrier/) |
| P7 · Metronom | Temposu potla ayarlanan, her 4. vuruşu vurgulayan metronom. | [`P7_Metronome`](P7_Metronome/) |
| P8 · Işık ölçer ibresi | Işık seviyesini servo ibresiyle göster; butonla okumayı dondur, parlak ışıkta uyarı LED'i yak. | [`P8_LightMeterNeedle`](P8_LightMeterNeedle/) |

## Klasörler

- `docs/` — site: `index.html` (projeler; 30'luk / 60'lık breadboard görünümü, şema, çalışan simülasyon), `temel.html` (temel Arduino kodları), `ask.js` (soru kutusu), PDF kitapçık. Tarayıcıda çift tıklayınca da açılır.
- `P1_…` - `P8_…` — Arduino IDE ile açılan `.ino` dosyaları ve her projenin README'si (iki breadboard yerleşimi, adımlar, Try this çözümleri).
- `server.js` — siteyi yayınlar ve `/api/ask` ile soruları Claude'a iletir. Bağımlılık yok (Node 20+).
- `data/projects.json` — asistanın her proje için bildiği bilgi (kod, davranış, yerleşim).
- `Dockerfile` — Coolify bunu kullanır.

## Coolify'da yayınlamak

1. Repoyu GitHub'a yükle (aşağıda).
2. Coolify → **New Resource** → repo (public ya da GitHub App ile private) → **Build Pack: Dockerfile**.
3. **Ports Exposes: 3000**, domain'ini gir (ör. `arduino.senin-alanin.com`).
4. **Environment Variables**: `ANTHROPIC_API_KEY` = anahtarın (Coolify'da *secret* olarak). İsteğe bağlı: `CLAUDE_MODEL` (varsayılan `claude-haiku-5-5`), `MAX_TOKENS`, `PER_IP_HOURLY` (varsayılan 20), `DAILY_LIMIT` (varsayılan 400).
5. **Deploy**. `/api/health` → `{"ai":true}` dönerse soru kutusu açıktır.

Anahtar sadece sunucuda durur; tarayıcıya gönderilmez. Kotalar bellekte tutulur, sunucu yeniden başlayınca sıfırlanır. Ayrıca Claude Console'da bu anahtar için aylık harcama limiti koy: kota kodu tek koruma olmasın. Anahtar tanımlı değilse site yine çalışır, sadece soru kutusu görünmez.

## Varsayılan pinler

| Sinyal | Pin |
|---|---|
| Analog giriş (pot / LDR) | A0 |
| Buton (INPUT_PULLUP, basılıyken LOW) | D2 |
| Çıkış 1, 2, 3 (LED) | D5, D6, D7 |
| Buzzer | D8 |
| Servo sinyali | D9 |

## Breadboard düzeni

Sitede 30'luk (400 delik) ve 60'lık (830 delik) seçenekleri var; seçimin tarayıcıda hatırlanır. Üst rayda + kenarda, − içte. Raylarda delikler 5'erli gruplu: 6, 12, 18… sütunlarında ray deliği yok, kabloyu yanındaki en yakın deliğe tak.

**30'luk:**

- Arduino 5V → üst + ray (sütun 1), GND → üst − ray (sütun 3); sütun 28 ve 29'da üst rayları alt raylara iki kısa kabloyla köprüle.
- **Üst yarı (a-e):** pot ya da LDR. Arduino kabloları **b** satırına, raya giden kısa kablolar **a** satırından.
- **Buton** ortadaki boşluğun üstünde (`e`/`f`); D2 bir köşeye, GND **çapraz** köşeye — hangi yönde takılırsa takılsın çalışır.
- **Alt yarı (f-j):** çıkışlar. LED: `Dx → f`, uzun bacak aynı sütunda `i`, kısa bacak yan sütunda `i`, 220 Ω direnç oradan (`j`) alt − raya. Buzzer ve servo da alt yarıda.

**60'lık:** her şey kılavuzdaki sırayla üst yarıda (`Dx → b`, 220 Ω `d` satırında 4 delik aralıkla, LED `e` satırında), servo alt yarıda.

**Eleman ölçüleri:** LED bacakları yan yana (2,54 mm), direnç 4 delik aralık (10 mm), pot bacakları arası 1 delik boş (5 mm), buzzer bacakları 3 delik (7,6 mm), buton ortadaki boşluğun üstünde (7,6 mm), LDR 2 delik.

## GitHub Pages (isteğe bağlı)

*Settings → Pages → Branch: main, folder: /docs* ile site sunucusuz da yayınlanır; o zaman soru kutusu görünmez.

## Repoyu yüklemek

```bash
cd arduino-lab-cen3005
git remote add origin https://github.com/<kullanıcı-adın>/arduino-lab-cen3005.git
git push -u origin main
```

> Kodlar kılavuzdaki davranışa göre yazıldı; sınavdan önce gerçek devrede deneyip kontrol et.