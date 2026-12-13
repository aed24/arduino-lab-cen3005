# P3 · Yaya geçidi (Pedestrian Crossing)

Yaya butona bastığında karşıya geçmesine izin veren trafik ışığı.

## İstenen davranış

- Beklemede yeşil yanar.
- Butona basılınca: yeşil söner, sarı 2 s yanar, sonra kırmızı “kırmızı süresi” kadar, sonra yine yeşil.
- Kırmızı süresi potla 2 s ile 6 s arasında ayarlanır (map). Seçilen süre Serial Monitor'a yazılır.

## Bağlantılar

| Parça | Bağlantı |
|---|---|
| Potansiyometre | Dış bacaklar 5V ve GND'ye, orta bacak (wiper) A0'a. |
| Buton | Bir bacak D2, çapraz bacak GND. Direnç yok: INPUT_PULLUP, basılıyken LOW okur. |
| Kırmızı LED | D5 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Sarı LED | D6 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Yeşil LED | D7 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |

## Breadboard yerleşimi (delik delik)

Yerleşim 1-30. sütunlara sığar: yarım (400 delik, 30 sütun) ve tam (830 delik) breadboard'da aynı delikler. Satır harfleri breadboard'unda ters sırada olabilir; önemli olan aynı sütun ve ortadaki boşluğun aynı tarafı. Ray: aynı hizadaki en yakın delik. LED'in 220 Ω direnci katot tarafında: seri bağlı olduğu için kılavuzdaki anot tarafıyla aynı şey.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 29)
- [ ] Köprü: üst + ray → alt + ray (sütun 30)

**Potansiyometre (üst yarı)**

- [ ] Bacaklar: e5, e6 (orta = wiper), e7
- [ ] Kablo: a5 → üst + ray
- [ ] Arduino A0 → b6
- [ ] Kablo: a7 → üst − ray

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e9, e11, f9, f11
- [ ] Arduino D2 → b9
- [ ] Kablo: j11 → alt − ray (çapraz bacak = GND)

**Kırmızı LED (D5, alt yarı)**

- [ ] Arduino D5 → f13
- [ ] LED uzun bacak (anot +) i13, kısa bacak (katot) i14
- [ ] 220 Ω direnç: j14 → alt − ray

**Sarı LED (D6, alt yarı)**

- [ ] Arduino D6 → f16
- [ ] LED uzun bacak (anot +) i16, kısa bacak (katot) i17
- [ ] 220 Ω direnç: j17 → alt − ray

**Yeşil LED (D7, alt yarı)**

- [ ] Arduino D7 → f19
- [ ] LED uzun bacak (anot +) i19, kısa bacak (katot) i20
- [ ] 220 Ω direnç: j20 → alt − ray

## Kod

Arduino IDE'de `P3_PedestrianCrossing.ino` dosyasını aç. ID satırındaki öğrenci numarasını ve değerleri sınav kartındakilerle değiştir.

## Kontrol adımları

1. Açılış: sadece yeşil yanıyor.
2. Butona bas: ~2 s sarı, sonra kırmızı, sonra yeşil.
3. Potu tamamen sola çevir ve bas: kırmızı ~2 s (Serial Monitor'a bak).
4. Tamamen sağa çevir ve bas: kırmızı ~6 s.

## Try this — çözümler

### Kırmızının son saniyesinde sarı yanıp sönsün.

Kırmızı bekleme süresini ikiye böl: önce redTime - 1000, sonra 1 s boyunca sarıyı blink et.

```cpp
digitalWrite(redPin, HIGH);
delay(redTime - 1000);
for (int i = 0; i < 2; i++) {       // 2 × 500 ms = 1 s
  digitalWrite(yellowPin, HIGH);
  delay(250);
  digitalWrite(yellowPin, LOW);
  delay(250);
}
digitalWrite(redPin, LOW);
```

### Işık tekrar yeşile döndükten sonra 5 s boyunca butonu yok say.

Yeşile dönüş anını millis() ile sakla, koşula ekle.

```cpp
unsigned long readyAt = 0;         // global

// loop() başı:
if (digitalRead(buttonPin) == LOW && millis() >= readyAt) {
  // ... aynı sarı / kırmızı dizisi ...
  digitalWrite(greenPin, HIGH);
  readyAt = millis() + 5000;      // 5 s kilit
}
```
