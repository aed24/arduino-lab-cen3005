# P7 · Metronom (Metronome)

Temposu potla ayarlanan, her 4. vuruşu vurgulayan metronom.

## İstenen davranış

- Buton metronomu başlatır/durdurur.
- Pot tempoyu 60-180 BPM arasında ayarlar (her vuruş 60000 / BPM ms).
- Her vuruşta vuruş LED'i ve buzzer 50 ms yanar. Her 4. vuruşta vurgu LED'i de yanar.

## Bağlantılar

| Parça | Bağlantı |
|---|---|
| Potansiyometre | Dış bacaklar 5V ve GND'ye, orta bacak (wiper) A0'a. |
| Buton | Bir bacak D2, çapraz bacak GND. Direnç yok: INPUT_PULLUP, basılıyken LOW okur. |
| Vuruş LED | D5 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Vurgu LED | D6 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Aktif buzzer | Uzun bacak (+) D8'e, kısa bacak (−) GND'ye. |

## Breadboard yerleşimi (delik delik)

Satır harfleri breadboard'unda ters sırada olabilir; önemli olan aynı sütun ve ortadaki boşluğun aynı tarafı. Üst rayda + kenarda, − içte. Ray: aynı hizadaki en yakın delik.

### 30'luk breadboard (400 delik)

Girişler üst yarıda, çıkışlar alt yarıda. LED'in 220 Ω direnci katot tarafında: seri bağlı olduğu için kılavuzdaki anot tarafıyla aynı şey.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 29)
- [ ] Köprü: üst + ray → alt + ray (sütun 30)

**Potansiyometre (üst yarı, bacaklar arası 1 delik boş)**

- [ ] Bacaklar: e5, e7 (orta = wiper), e9
- [ ] Kablo: a5 → üst + ray
- [ ] Arduino A0 → b7
- [ ] Kablo: a9 → üst − ray

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e11, e13, f11, f13
- [ ] Arduino D2 → b11
- [ ] Kablo: j13 → alt − ray (çapraz bacak = GND)

**Vuruş LED (D5, alt yarı)**

- [ ] Arduino D5 → f15
- [ ] LED uzun bacak (anot +) i15, kısa bacak (katot) i16
- [ ] 220 Ω direnç: j16 → alt − ray

**Vurgu LED (D6, alt yarı)**

- [ ] Arduino D6 → f18
- [ ] LED uzun bacak (anot +) i18, kısa bacak (katot) i19
- [ ] 220 Ω direnç: j19 → alt − ray

**Aktif buzzer (D8, alt yarı)**

- [ ] Uzun bacak (+) g21, kısa bacak (−) g24
- [ ] Arduino D8 → f21
- [ ] Kablo: j24 → alt − ray

### 60'lık breadboard (830 delik)

Kılavuzla birebir: D pini → 220 Ω → LED uzun bacak.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 35)
- [ ] Köprü: üst + ray → alt + ray (sütun 36)

**Potansiyometre (üst yarı, bacaklar arası 1 delik boş)**

- [ ] Bacaklar: e5, e7 (orta = wiper), e9
- [ ] Kablo: a5 → üst + ray
- [ ] Arduino A0 → b7
- [ ] Kablo: a9 → üst − ray

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e11, e13, f11, f13
- [ ] Arduino D2 → b11
- [ ] Kablo: j13 → alt − ray (çapraz bacak = GND)

**Vuruş LED (D5)**

- [ ] Arduino D5 → b16
- [ ] 220 Ω direnç: d16 – d20
- [ ] LED uzun bacak (anot +) e20, kısa bacak (katot) e21
- [ ] Kablo: a21 → üst − ray

**Vurgu LED (D6)**

- [ ] Arduino D6 → b23
- [ ] 220 Ω direnç: d23 – d27
- [ ] LED uzun bacak (anot +) e27, kısa bacak (katot) e28
- [ ] Kablo: a28 → üst − ray

**Aktif buzzer (D8)**

- [ ] Uzun bacak (+) d30, kısa bacak (−) d33
- [ ] Arduino D8 → b30
- [ ] Kablo: a33 → üst − ray

## Kod

Arduino IDE'de `P7_Metronome.ino` dosyasını aç. ID satırındaki öğrenci numarasını ve değerleri sınav kartındakilerle değiştir.

## Kontrol adımları

1. Açılış: hiçbir şey olmaz.
2. Butona bas: vuruşlar başlar; her 4. vuruşta vurgu LED'i de yanar.
3. Potu çevir: tempo saniyede ~1 vuruştan ~3 vuruşa değişir.
4. Butona bas: vuruşlar durur.

## Try this — çözümler

### BPM değiştiğinde Serial Monitor'a yazdır.

Son yazılan BPM'i sakla; pot gürültüsü için 1'den büyük farkta yaz.

```cpp
int lastBpm = 0;                  // global

// bpm hesaplandıktan sonra:
if (abs(bpm - lastBpm) > 1) {
  Serial.print("BPM: ");
  Serial.println(bpm);
  lastBpm = bpm;
}
```

### Vurgu her 4. değil her 3. vuruşta olsun.

Tek sabit değişir.

```cpp
int ACCENT = 3;
```
