# P5 · Hedef sayacı (Target Counter)

Buton basışlarını üç LED'de ikilik sayı olarak say; potla seçilen hedefe ulaşınca haber ver.

## İstenen davranış

- Her basış sayacı 1 artırır. Sayaç ikilik gösterilir: bit 0 D5, bit 1 D6, bit 2 D7.
- Pot 1-7 arası hedef seçer. Her basışta sayaç ve hedef Serial Monitor'a yazılır.
- Sayaç hedefe ulaşınca üç LED 3 kez yanıp söner ve sayaç 0'a döner.

## Bağlantılar

| Parça | Bağlantı |
|---|---|
| Potansiyometre | Dış bacaklar 5V ve GND'ye, orta bacak (wiper) A0'a. |
| Buton | Bir bacak D2, çapraz bacak GND. Direnç yok: INPUT_PULLUP, basılıyken LOW okur. |
| Bit 0 LED | D5 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Bit 1 LED | D6 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Bit 2 LED | D7 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |

## Breadboard yerleşimi (delik delik)

Satır harfleri breadboard'unda ters sırada olabilir; önemli olan aynı sütun ve ortadaki boşluğun aynı tarafı. Üst rayda + kenarda, − içte. Ray: aynı hizadaki en yakın delik.

### 30'luk breadboard (400 delik)

Girişler üst yarıda, çıkışlar alt yarıda. LED'in 220 Ω direnci katot tarafında: seri bağlı olduğu için kılavuzdaki anot tarafıyla aynı şey.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 28)
- [ ] Köprü: üst + ray → alt + ray (sütun 29)

**Potansiyometre (üst yarı, bacaklar arası 1 delik boş)**

- [ ] Bacaklar: e5, e7 (orta = wiper), e9
- [ ] Kablo: a5 → üst + ray
- [ ] Arduino A0 → b7
- [ ] Kablo: a9 → üst − ray

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e11, e13, f11, f13
- [ ] Arduino D2 → b11
- [ ] Kablo: j13 → alt − ray (çapraz bacak = GND)

**Bit 0 LED (D5, alt yarı)**

- [ ] Arduino D5 → f15
- [ ] LED uzun bacak (anot +) i15, kısa bacak (katot) i16
- [ ] 220 Ω direnç: j16 → alt − ray

**Bit 1 LED (D6, alt yarı)**

- [ ] Arduino D6 → f18
- [ ] LED uzun bacak (anot +) i18, kısa bacak (katot) i19
- [ ] 220 Ω direnç: j19 → alt − ray

**Bit 2 LED (D7, alt yarı)**

- [ ] Arduino D7 → f21
- [ ] LED uzun bacak (anot +) i21, kısa bacak (katot) i22
- [ ] 220 Ω direnç: j22 → alt − ray

### 60'lık breadboard (830 delik)

Kılavuzla birebir: D pini → 220 Ω → LED uzun bacak.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 37)
- [ ] Köprü: üst + ray → alt + ray (sütun 38)

**Potansiyometre (üst yarı, bacaklar arası 1 delik boş)**

- [ ] Bacaklar: e5, e7 (orta = wiper), e9
- [ ] Kablo: a5 → üst + ray
- [ ] Arduino A0 → b7
- [ ] Kablo: a9 → üst − ray

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e11, e13, f11, f13
- [ ] Arduino D2 → b11
- [ ] Kablo: j13 → alt − ray (çapraz bacak = GND)

**Bit 0 LED (D5)**

- [ ] Arduino D5 → b16
- [ ] 220 Ω direnç: d16 – d20
- [ ] LED uzun bacak (anot +) e20, kısa bacak (katot) e21
- [ ] Kablo: a21 → üst − ray

**Bit 1 LED (D6)**

- [ ] Arduino D6 → b23
- [ ] 220 Ω direnç: d23 – d27
- [ ] LED uzun bacak (anot +) e27, kısa bacak (katot) e28
- [ ] Kablo: a28 → üst − ray

**Bit 2 LED (D7)**

- [ ] Arduino D7 → b30
- [ ] 220 Ω direnç: d30 – d34
- [ ] LED uzun bacak (anot +) e34, kısa bacak (katot) e35
- [ ] Kablo: a35 → üst − ray

## Kod

Arduino IDE'de `P5_TargetCounter.ino` dosyasını aç. ID satırındaki öğrenci numarasını ve değerleri sınav kartındakilerle değiştir.

## Kontrol adımları

1. Açılış: tüm LED'ler sönük.
2. Hedefi 7 yap (pot tamamen sağda). 5 kez bas: 101 (D7 ve D5 yanık).
3. İki kez daha bas: LED'ler 3 kez yanıp söner ve söner.
4. Hedefi 2 yap (Serial Monitor'dan kontrol et), iki kez bas: blink ve sıfırlama.

## Try this — çözümler

### Uzun basış (1 s'den fazla) sayacı 0'a sıfırlasın.

Basış anını kaydet, buton bırakılana kadar bekle, süreyi ölç.

```cpp
if (digitalRead(buttonPin) == LOW) {
  unsigned long t0 = millis();
  while (digitalRead(buttonPin) == LOW) { }   // bırakılmasını bekle
  delay(50);                                  // kontak sıçraması
  if (millis() - t0 > 1000) {
    count = 0;                                // uzun basış
    showCount();
  } else {
    count = count + 1;                        // kısa basış: normal sayım
    // ... yazdırma, showCount, hedef kontrolü ...
  }
}
```

### Yukarı değil, hedeften 0'a geri say.

Sayacı hedefle başlat, her basışta azalt, 0'da blink ve tekrar hedefe dön.

```cpp
int count = -1;                 // -1 = henüz başlamadı

// loop() içinde:
if (count < 0) count = target;
if (digitalRead(buttonPin) == LOW) {
  count = count - 1;
  showCount();
  delay(300);
  if (count == 0) {
    // ... 3 kez blink ...
    count = target;
    showCount();
  }
}
```
