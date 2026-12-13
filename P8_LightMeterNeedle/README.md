# P8 · Işık ölçer ibresi (Light Meter Needle)

Işık seviyesini servo ibresiyle göster; butonla okumayı dondur, parlak ışıkta uyarı LED'i yak.

## İstenen davranış

- Servo açısı LDR okumasını izler: 0 → 0°, 1023 → 180° (map).
- Buton ibreyi dondurur (hold); tekrar basınca bırakır. Hold LED'i durumu gösterir.
- LDR okuması T = 700'ün üstündeyken uyarı LED'i yanar, hold sırasında da.

## Bağlantılar

| Parça | Bağlantı |
|---|---|
| LDR | 5V → LDR → A0, ve A0 → 10 kΩ → GND (gerilim bölücü). Işık arttıkça okuma büyür. |
| Buton | Bir bacak D2, çapraz bacak GND. Direnç yok: INPUT_PULLUP, basılıyken LOW okur. |
| Hold LED | D5 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Uyarı LED | D6 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| SG90 servo | Kahverengi → GND, kırmızı → 5V, turuncu (sinyal) → D9. |

## Breadboard yerleşimi (delik delik)

Sütunlar 1-63, satırlar a-j. Breadboard'unda harfler ters sırada olabilir; önemli olan aynı sütun ve ortadaki boşluğun aynı tarafı. Ray: aynı hizadaki en yakın delik.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 37)
- [ ] Köprü: üst + ray → alt + ray (sütun 38)

**LDR + 10 kΩ (gerilim bölücü)**

- [ ] LDR bacakları: d5 ve d7
- [ ] Kablo: a5 → üst + ray
- [ ] 10 kΩ direnç: c7 – c10
- [ ] Kablo: a10 → üst − ray
- [ ] Arduino A0 → b7 (LDR ile direncin birleştiği sütun)

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e13, e15, f13, f15
- [ ] Arduino D2 → b13
- [ ] Kablo: j15 → alt − ray (çapraz bacak = GND)

**Hold LED (D5)**

- [ ] Arduino D5 → b18
- [ ] 220 Ω direnç: d18 – d21
- [ ] LED uzun bacak (anot +) e21, kısa bacak (katot) e22
- [ ] Kablo: a22 → üst − ray

**Uyarı LED (D6)**

- [ ] Arduino D6 → b25
- [ ] 220 Ω direnç: d25 – d28
- [ ] LED uzun bacak (anot +) e28, kısa bacak (katot) e29
- [ ] Kablo: a29 → üst − ray

**SG90 servo (alt yarı)**

- [ ] Servo kabloları: kahverengi j32, kırmızı j33, turuncu j34
- [ ] Kablo: i32 → alt − ray
- [ ] Kablo: i33 → alt + ray
- [ ] Arduino D9 → h34

## Kod

Arduino IDE'de `P8_LightMeterNeedle.ino` dosyasını aç. ID satırındaki öğrenci numarasını ve değerleri sınav kartındakilerle değiştir.

## Kontrol adımları

1. LDR'yi kapat: ibre 0°'ye doğru gider.
2. Işık tut: ibre 180°'ye doğru gider, uyarı LED'i yanar.
3. Butona bas ve ışığı değiştir: ibre sabit, hold LED'i yanık.
4. Tekrar bas: ibre yine ışığı izler.

## Try this — çözümler

### Son 8 okumanın ortalamasını alarak ibreyi yumuşat.

Dairesel dizi + toplam.

```cpp
int readings[8];                  // global, başta 0
int idx = 0;
long total = 0;

// loop() içinde:
total = total - readings[idx];
readings[idx] = analogRead(ldrPin);
total = total + readings[idx];
idx = (idx + 1) % 8;
int light = total / 8;            // ortalama
```

### Ölçeği ters çevir: karanlık 180° versin.

map'in çıkış aralığını değiştir.

```cpp
int angle = map(light, 0, 1023, 180, 0);
```
