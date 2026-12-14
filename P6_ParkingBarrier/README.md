# P6 · Otopark bariyeri (Parking Barrier)

Servo ile bariyer: buton açar, potla ayarlanan süre sonra kendi kendine kapanır.

## İstenen davranış

- Beklemede bariyer kapalı (servo 0°) ve kırmızı yanar.
- Butona basılınca bariyer açılır (servo 90°), kırmızı söner, yeşil yanar.
- Açık kalma süresi bitince bariyer kapanır, kırmızı yine yanar. Süre potla 2-8 s; Serial Monitor'a yazılır.

## Bağlantılar

| Parça | Bağlantı |
|---|---|
| Potansiyometre | Dış bacaklar 5V ve GND'ye, orta bacak (wiper) A0'a. |
| Buton | Bir bacak D2, çapraz bacak GND. Direnç yok: INPUT_PULLUP, basılıyken LOW okur. |
| Yeşil LED | D5 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Kırmızı LED | D6 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| SG90 servo | Kahverengi → GND, kırmızı → 5V, turuncu (sinyal) → D9. |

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

**Yeşil LED (D5, alt yarı)**

- [ ] Arduino D5 → f15
- [ ] LED uzun bacak (anot +) i15, kısa bacak (katot) i16
- [ ] 220 Ω direnç: j16 → alt − ray

**Kırmızı LED (D6, alt yarı)**

- [ ] Arduino D6 → f18
- [ ] LED uzun bacak (anot +) i18, kısa bacak (katot) i19
- [ ] 220 Ω direnç: j19 → alt − ray

**SG90 servo (alt yarı)**

- [ ] Servo kabloları: kahverengi j21, kırmızı j22, turuncu j23
- [ ] Kablo: i21 → alt − ray
- [ ] Kablo: i22 → alt + ray
- [ ] Arduino D9 → h23

### 60'lık breadboard (830 delik)

Kılavuzla birebir: D pini → 220 Ω → LED uzun bacak.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 34)
- [ ] Köprü: üst + ray → alt + ray (sütun 35)

**Potansiyometre (üst yarı, bacaklar arası 1 delik boş)**

- [ ] Bacaklar: e5, e7 (orta = wiper), e9
- [ ] Kablo: a5 → üst + ray
- [ ] Arduino A0 → b7
- [ ] Kablo: a9 → üst − ray

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e11, e13, f11, f13
- [ ] Arduino D2 → b11
- [ ] Kablo: j13 → alt − ray (çapraz bacak = GND)

**Yeşil LED (D5)**

- [ ] Arduino D5 → b16
- [ ] 220 Ω direnç: d16 – d20
- [ ] LED uzun bacak (anot +) e20, kısa bacak (katot) e21
- [ ] Kablo: a21 → üst − ray

**Kırmızı LED (D6)**

- [ ] Arduino D6 → b23
- [ ] 220 Ω direnç: d23 – d27
- [ ] LED uzun bacak (anot +) e27, kısa bacak (katot) e28
- [ ] Kablo: a28 → üst − ray

**SG90 servo (alt yarı)**

- [ ] Servo kabloları: kahverengi j30, kırmızı j31, turuncu j32
- [ ] Kablo: i30 → alt − ray
- [ ] Kablo: i31 → alt + ray
- [ ] Arduino D9 → h32

## Kod

Arduino IDE'de `P6_ParkingBarrier.ino` dosyasını aç. ID satırındaki öğrenci numarasını ve değerleri sınav kartındakilerle değiştir.

## Kontrol adımları

1. Açılış: servo 0°, kırmızı yanık.
2. Butona bas: servo 90°'ye döner, yeşil yanar.
3. Pot tamamen solda: bariyer ~2 s sonra kapanır.
4. Pot tamamen sağda: bariyer ~8 s sonra kapanır.

## Try this — çözümler

### Servo zıplamasın, yavaş dönsün (her 15 ms'de 1°).

write(90) ve write(0) yerine for döngüsü.

```cpp
for (int a = 0; a <= 90; a++) {   // aç
  barrier.write(a);
  delay(15);
}
// ...
for (int a = 90; a >= 0; a--) {   // kapat
  barrier.write(a);
  delay(15);
}
```

### Arabaları (basışları) say, toplamı yazdır.

Global bir sayaç, her açılışta artır.

```cpp
int cars = 0;                     // global

// butona basılınca:
cars = cars + 1;
Serial.print("Cars: ");
Serial.println(cars);
```
