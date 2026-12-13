# P1 · Gece lambası (Night Lamp)

Oda karardığında kendi kendine yanan, butonla tüm sistemi açıp kapatan bir lamba.

## İstenen davranış

- Buton sistemi açar/kapatır (toggle); durum LED'i sistemin açık olduğunu gösterir.
- Sistem açıkken LDR okuması T = 400'ün altındaysa lamba LED'i yanar.
- Lamba her yandığında buzzer bir kez 100 ms öter.
- Sistem kapalıyken ışık ne olursa olsun lamba sönük kalır.

## Bağlantılar

| Parça | Bağlantı |
|---|---|
| LDR | 5V → LDR → A0, ve A0 → 10 kΩ → GND (gerilim bölücü). Işık arttıkça okuma büyür. |
| Buton | Bir bacak D2, çapraz bacak GND. Direnç yok: INPUT_PULLUP, basılıyken LOW okur. |
| Lamba LED | D5 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Durum LED | D6 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Aktif buzzer | Uzun bacak (+) D8'e, kısa bacak (−) GND'ye. |

## Breadboard yerleşimi (delik delik)

Yerleşim 1-30. sütunlara sığar: yarım (400 delik, 30 sütun) ve tam (830 delik) breadboard'da aynı delikler. Satır harfleri breadboard'unda ters sırada olabilir; önemli olan aynı sütun ve ortadaki boşluğun aynı tarafı. Ray: aynı hizadaki en yakın delik. LED'in 220 Ω direnci katot tarafında: seri bağlı olduğu için kılavuzdaki anot tarafıyla aynı şey.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 29)
- [ ] Köprü: üst + ray → alt + ray (sütun 30)

**LDR + 10 kΩ (gerilim bölücü, üst yarı)**

- [ ] LDR bacakları: d5 ve d7
- [ ] Kablo: a5 → üst + ray
- [ ] 10 kΩ direnç: c7 – c10
- [ ] Kablo: a10 → üst − ray
- [ ] Arduino A0 → b7 (LDR ile direncin birleştiği sütun)

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e12, e14, f12, f14
- [ ] Arduino D2 → b12
- [ ] Kablo: j14 → alt − ray (çapraz bacak = GND)

**Lamba LED (D5, alt yarı)**

- [ ] Arduino D5 → f16
- [ ] LED uzun bacak (anot +) i16, kısa bacak (katot) i17
- [ ] 220 Ω direnç: j17 → alt − ray

**Durum LED (D6, alt yarı)**

- [ ] Arduino D6 → f19
- [ ] LED uzun bacak (anot +) i19, kısa bacak (katot) i20
- [ ] 220 Ω direnç: j20 → alt − ray

**Aktif buzzer (D8, alt yarı)**

- [ ] Uzun bacak (+) g22, kısa bacak (−) g25
- [ ] Arduino D8 → f22
- [ ] Kablo: j25 → alt − ray

## Kod

Arduino IDE'de `P1_NightLamp.ino` dosyasını aç. ID satırındaki öğrenci numarasını ve değerleri sınav kartındakilerle değiştir.

## Kontrol adımları

1. Açılış: durum ve lamba sönük.
2. Butona bas: durum LED'i yanar. LDR'yi elinle kapat: lamba yanar, bir kısa bip.
3. LDR'yi aç: lamba söner. Tekrar kapat: lamba yanar, yine bip.
4. LDR kapalıyken butona bas: durum ve lamba ikisi de söner.

## Try this — çözümler

### Lamba karanlıkta değil, aydınlıkta yansın.

Tek karşılaştırmayı çevirmek yeter.

```cpp
if (state == 1 && light > T) {   // < yerine >
  newLamp = 1;
}
```

### LDR okumasını her 500 ms'de Serial Monitor'a yaz, odana göre eşik seç.

delay kullanma, millis() ile zamanla; yoksa buton gecikir.

```cpp
unsigned long lastPrint = 0;      // global

// loop() içinde, light okunduktan sonra:
if (millis() - lastPrint >= 500) {
  lastPrint = millis();
  Serial.print("LDR: ");
  Serial.println(light);
}
```
