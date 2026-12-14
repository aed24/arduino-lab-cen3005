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

Satır harfleri breadboard'unda ters sırada olabilir; önemli olan aynı sütun ve ortadaki boşluğun aynı tarafı. Üst rayda + kenarda, − içte. Ray: aynı hizadaki en yakın delik.

### 30'luk breadboard (400 delik)

Girişler üst yarıda, çıkışlar alt yarıda. LED'in 220 Ω direnci katot tarafında: seri bağlı olduğu için kılavuzdaki anot tarafıyla aynı şey.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 28)
- [ ] Köprü: üst + ray → alt + ray (sütun 29)

**LDR + 10 kΩ (gerilim bölücü, üst yarı)**

- [ ] LDR bacakları: d5 ve d7
- [ ] Kablo: a5 → üst + ray
- [ ] 10 kΩ direnç: c7 – c11
- [ ] Kablo: a11 → üst − ray
- [ ] Arduino A0 → b7 (LDR ile direncin birleştiği sütun)

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e13, e15, f13, f15
- [ ] Arduino D2 → b13
- [ ] Kablo: j15 → alt − ray (çapraz bacak = GND)

**Lamba LED (D5, alt yarı)**

- [ ] Arduino D5 → f17
- [ ] LED uzun bacak (anot +) i17, kısa bacak (katot) i18
- [ ] 220 Ω direnç: j18 → alt − ray

**Durum LED (D6, alt yarı)**

- [ ] Arduino D6 → f20
- [ ] LED uzun bacak (anot +) i20, kısa bacak (katot) i21
- [ ] 220 Ω direnç: j21 → alt − ray

**Aktif buzzer (D8, alt yarı)**

- [ ] Uzun bacak (+) g23, kısa bacak (−) g26
- [ ] Arduino D8 → f23
- [ ] Kablo: j26 → alt − ray

### 60'lık breadboard (830 delik)

Kılavuzla birebir: D pini → 220 Ω → LED uzun bacak.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 37)
- [ ] Köprü: üst + ray → alt + ray (sütun 38)

**LDR + 10 kΩ (gerilim bölücü, üst yarı)**

- [ ] LDR bacakları: d5 ve d7
- [ ] Kablo: a5 → üst + ray
- [ ] 10 kΩ direnç: c7 – c11
- [ ] Kablo: a11 → üst − ray
- [ ] Arduino A0 → b7 (LDR ile direncin birleştiği sütun)

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e13, e15, f13, f15
- [ ] Arduino D2 → b13
- [ ] Kablo: j15 → alt − ray (çapraz bacak = GND)

**Lamba LED (D5)**

- [ ] Arduino D5 → b18
- [ ] 220 Ω direnç: d18 – d22
- [ ] LED uzun bacak (anot +) e22, kısa bacak (katot) e23
- [ ] Kablo: a23 → üst − ray

**Durum LED (D6)**

- [ ] Arduino D6 → b25
- [ ] 220 Ω direnç: d25 – d29
- [ ] LED uzun bacak (anot +) e29, kısa bacak (katot) e30
- [ ] Kablo: a30 → üst − ray

**Aktif buzzer (D8)**

- [ ] Uzun bacak (+) d32, kısa bacak (−) d35
- [ ] Arduino D8 → b32
- [ ] Kablo: a35 → üst − ray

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
