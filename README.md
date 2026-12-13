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

- `docs/index.html` — etkileşimli sayfa: breadboard ve şema çizimi, çalışan simülasyon (pot/LDR kaydırıcısı, buton, LED, buzzer, servo), Serial Monitor. Tarayıcıda çift tıklayınca açılır.
- `docs/Arduino-Lab-Calisma-Kitapcigi.pdf` — yazdırılabilir çalışma kitapçığı.
- Her proje klasöründe Arduino IDE ile açılan `.ino` dosyası ve o projenin README'si var.

## Varsayılan pinler

| Sinyal | Pin |
|---|---|
| Analog giriş (pot / LDR) | A0 |
| Buton (INPUT_PULLUP, basılıyken LOW) | D2 |
| Çıkış 1, 2, 3 (LED) | D5, D6, D7 |
| Buzzer | D8 |
| Servo sinyali | D9 |

## Breadboard düzeni (tüm projelerde aynı mantık)

- Arduino 5V → üst + ray (sütun 1), GND → üst − ray (sütun 3); son parçadan sonra üst rayları alt raylara iki kısa kabloyla köprüle.
- Her parça kendi sütunlarında: Arduino kabloları **b** satırına, raya giden kısa kablolar **a** (üst yarı) veya **i/j** (alt yarı) satırından.
- LED: `Dx → b`, 220 Ω direnç `d` satırında 3 sütun boyunca, LED uzun bacak direncin bittiği sütunda (`e`), kısa bacak yanındaki sütunda, oradan − raya.
- Buton ortadaki boşluğun üstünde (`e`/`f`); D2 bir köşeye, GND **çapraz** köşeye — buton hangi yönde takılırsa takılsın çalışır.

## GitHub Pages

Repo ayarlarında *Settings → Pages → Branch: main, folder: /docs* seçersen etkileşimli sayfa `https://<kullanıcı-adın>.github.io/arduino-lab-cen3005/` adresinde açılır.

## Repoyu yüklemek

```bash
cd arduino-lab-cen3005
git remote add origin https://github.com/<kullanıcı-adın>/arduino-lab-cen3005.git
git push -u origin main
```

> Kodlar kılavuzdaki davranışa göre yazıldı; sınavdan önce gerçek devrede deneyip kontrol et.