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

**Yeşil LED (D5, alt yarı)**

- [ ] Arduino D5 → f13
- [ ] LED uzun bacak (anot +) i13, kısa bacak (katot) i14
- [ ] 220 Ω direnç: j14 → alt − ray

**Kırmızı LED (D6, alt yarı)**

- [ ] Arduino D6 → f16
- [ ] LED uzun bacak (anot +) i16, kısa bacak (katot) i17
- [ ] 220 Ω direnç: j17 → alt − ray

**SG90 servo (alt yarı)**

- [ ] Servo kabloları: kahverengi j19, kırmızı j20, turuncu j21
- [ ] Kablo: i19 → alt − ray
- [ ] Kablo: i20 → alt + ray
- [ ] Arduino D9 → h21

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
