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

Sütunlar 1-63, satırlar a-j. Breadboard'unda harfler ters sırada olabilir; önemli olan aynı sütun ve ortadaki boşluğun aynı tarafı. Ray: aynı hizadaki en yakın delik.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 35)
- [ ] Köprü: üst + ray → alt + ray (sütun 36)

**Potansiyometre**

- [ ] Bacaklar: e5, e6 (orta = wiper), e7
- [ ] Kablo: a5 → üst + ray
- [ ] Arduino A0 → b6
- [ ] Kablo: a7 → üst − ray

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e10, e12, f10, f12
- [ ] Arduino D2 → b10
- [ ] Kablo: j12 → alt − ray (çapraz bacak = GND)

**Vuruş LED (D5)**

- [ ] Arduino D5 → b15
- [ ] 220 Ω direnç: d15 – d18
- [ ] LED uzun bacak (anot +) e18, kısa bacak (katot) e19
- [ ] Kablo: a19 → üst − ray

**Vurgu LED (D6)**

- [ ] Arduino D6 → b22
- [ ] 220 Ω direnç: d22 – d25
- [ ] LED uzun bacak (anot +) e25, kısa bacak (katot) e26
- [ ] Kablo: a26 → üst − ray

**Aktif buzzer (D8)**

- [ ] Uzun bacak (+) d29, kısa bacak (−) d32
- [ ] Arduino D8 → b29
- [ ] Kablo: a32 → üst − ray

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
