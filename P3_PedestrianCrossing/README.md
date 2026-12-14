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

**Kırmızı LED (D5, alt yarı)**

- [ ] Arduino D5 → f15
- [ ] LED uzun bacak (anot +) i15, kısa bacak (katot) i16
- [ ] 220 Ω direnç: j16 → alt − ray

**Sarı LED (D6, alt yarı)**

- [ ] Arduino D6 → f18
- [ ] LED uzun bacak (anot +) i18, kısa bacak (katot) i19
- [ ] 220 Ω direnç: j19 → alt − ray

**Yeşil LED (D7, alt yarı)**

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

**Kırmızı LED (D5)**

- [ ] Arduino D5 → b16
- [ ] 220 Ω direnç: d16 – d20
- [ ] LED uzun bacak (anot +) e20, kısa bacak (katot) e21
- [ ] Kablo: a21 → üst − ray

**Sarı LED (D6)**

- [ ] Arduino D6 → b23
- [ ] 220 Ω direnç: d23 – d27
- [ ] LED uzun bacak (anot +) e27, kısa bacak (katot) e28
- [ ] Kablo: a28 → üst − ray

**Yeşil LED (D7)**

- [ ] Arduino D7 → b30
- [ ] 220 Ω direnç: d30 – d34
- [ ] LED uzun bacak (anot +) e34, kısa bacak (katot) e35
- [ ] Kablo: a35 → üst − ray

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
