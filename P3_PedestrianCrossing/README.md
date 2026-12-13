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

Sütunlar 1-63, satırlar a-j. Breadboard'unda harfler ters sırada olabilir; önemli olan aynı sütun ve ortadaki boşluğun aynı tarafı. Ray: aynı hizadaki en yakın delik.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 36)
- [ ] Köprü: üst + ray → alt + ray (sütun 37)

**Potansiyometre**

- [ ] Bacaklar: e5, e6 (orta = wiper), e7
- [ ] Kablo: a5 → üst + ray
- [ ] Arduino A0 → b6
- [ ] Kablo: a7 → üst − ray

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e10, e12, f10, f12
- [ ] Arduino D2 → b10
- [ ] Kablo: j12 → alt − ray (çapraz bacak = GND)

**Kırmızı LED (D5)**

- [ ] Arduino D5 → b15
- [ ] 220 Ω direnç: d15 – d18
- [ ] LED uzun bacak (anot +) e18, kısa bacak (katot) e19
- [ ] Kablo: a19 → üst − ray

**Sarı LED (D6)**

- [ ] Arduino D6 → b22
- [ ] 220 Ω direnç: d22 – d25
- [ ] LED uzun bacak (anot +) e25, kısa bacak (katot) e26
- [ ] Kablo: a26 → üst − ray

**Yeşil LED (D7)**

- [ ] Arduino D7 → b29
- [ ] 220 Ω direnç: d29 – d32
- [ ] LED uzun bacak (anot +) e32, kısa bacak (katot) e33
- [ ] Kablo: a33 → üst − ray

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
