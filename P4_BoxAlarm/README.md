# P4 · Kutu alarmı (Box Alarm)

Karanlık bir kutunun kapağı açılıp sensöre ışık geldiğinde çalan alarm.

## İstenen davranış

- Buton alarmı kurar/kapatır. “Kurulu” LED'i durumu gösterir.
- Kuruluyken LDR okuması T = 600'ün üstündeyse alarm LED'i yanıp söner (200 ms açık, 200 ms kapalı) ve buzzer öter.

## Bağlantılar

| Parça | Bağlantı |
|---|---|
| LDR | 5V → LDR → A0, ve A0 → 10 kΩ → GND (gerilim bölücü). Işık arttıkça okuma büyür. |
| Buton | Bir bacak D2, çapraz bacak GND. Direnç yok: INPUT_PULLUP, basılıyken LOW okur. |
| Kurulu LED | D5 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Alarm LED | D6 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| Aktif buzzer | Uzun bacak (+) D8'e, kısa bacak (−) GND'ye. |

## Breadboard yerleşimi (delik delik)

Yerleşim 1-30. sütunlara sığar: yarım (400 delik, 30 sütun) ve tam (830 delik) breadboard'da aynı delikler. Satır harfleri breadboard'unda ters sırada olabilir; önemli olan aynı sütun ve ortadaki boşluğun aynı tarafı. Ray: aynı hizadaki en yakın delik. LED'in 220 Ω direnci katot tarafında: seri bağlı olduğu için kılavuzdaki anot tarafıyla aynı şey.

**Güç ve ray köprüleri**

- [ ] Arduino 5V → üst + ray (sütun 1)
- [ ] Arduino GND → üst − ray (sütun 3)
- [ ] Köprü: üst − ray → alt − ray (sütun 29)
- [ ] Köprü: üst + ray → alt + ray (sütun 30)

**LDR + 10 kΩ (gerilim bölücü, üst yarı)**

- [ ] LDR bacakları: d5 ve d7
- [ ] Kablo: a5 → üst + ray
- [ ] 10 kΩ direnç: c7 – c10
- [ ] Kablo: a10 → üst − ray
- [ ] Arduino A0 → b7 (LDR ile direncin birleştiği sütun)

**Buton (ortadaki boşluğun üstünde)**

- [ ] Bacaklar: e12, e14, f12, f14
- [ ] Arduino D2 → b12
- [ ] Kablo: j14 → alt − ray (çapraz bacak = GND)

**Kurulu LED (D5, alt yarı)**

- [ ] Arduino D5 → f16
- [ ] LED uzun bacak (anot +) i16, kısa bacak (katot) i17
- [ ] 220 Ω direnç: j17 → alt − ray

**Alarm LED (D6, alt yarı)**

- [ ] Arduino D6 → f19
- [ ] LED uzun bacak (anot +) i19, kısa bacak (katot) i20
- [ ] 220 Ω direnç: j20 → alt − ray

**Aktif buzzer (D8, alt yarı)**

- [ ] Uzun bacak (+) g22, kısa bacak (−) g25
- [ ] Arduino D8 → f22
- [ ] Kablo: j25 → alt − ray

## Kod

Arduino IDE'de `P4_BoxAlarm.ino` dosyasını aç. ID satırındaki öğrenci numarasını ve değerleri sınav kartındakilerle değiştir.

## Kontrol adımları

1. Açılış: hepsi sönük. LDR'ye ışık tut: bir şey olmaz (kurulu değil).
2. Butona bas: kurulu LED'i yanar. LDR'yi kapat: alarm yok.
3. LDR'yi aç / ışık tut: alarm LED'i yanıp söner, buzzer öter.
4. Alarm sırasında butonu bir an basılı tut: her şey durur, kurulu LED'i söner.

## Try this — çözümler

### Işık gitse de alarm butona basılana kadar sürsün (mandallı alarm).

Alarmı ayrı bir değişkende tut; sadece buton (state = 0) sıfırlasın.

```cpp
int alarm = 0;                     // global

// loop() içinde:
if (state == 1 && light > T) alarm = 1;   // bir kez tetiklenince kalır
if (state == 0) alarm = 0;                // butonla kapat

if (alarm == 1) {
  digitalWrite(buzzerPin, HIGH);
  digitalWrite(alarmPin, HIGH);
  delay(BLINK);
  digitalWrite(alarmPin, LOW);
  delay(BLINK);
} else {
  digitalWrite(alarmPin, LOW);
  digitalWrite(buzzerPin, LOW);
}
```

### Işık arttıkça yanıp sönme hızlansın.

Bekleme süresini sabit yerine map ile ışıktan hesapla.

```cpp
int t = map(light, T, 1023, 300, 50);   // parlak = kısa süre
digitalWrite(alarmPin, HIGH);
delay(t);
digitalWrite(alarmPin, LOW);
delay(t);
```
