# P2 · Seviye çubuğu (Level Bar)

Potansiyometrenin konumunu üç LED'lik bir çubukta göster, butonla çubuğu dondur.

## İstenen davranış

- Potansiyometreyi oku (0-1023). 250 üstü LED 1, 500 üstü LED 2, 750 üstü LED 3 yanar; 0-3 LED.
- Buton çubuğu mevcut seviyede dondurur (hold). Tekrar basınca çubuk yine potu takip eder.

## Bağlantılar

| Parça | Bağlantı |
|---|---|
| Potansiyometre | Dış bacaklar 5V ve GND'ye, orta bacak (wiper) A0'a. |
| Buton | Bir bacak D2, çapraz bacak GND. Direnç yok: INPUT_PULLUP, basılıyken LOW okur. |
| LED 1 LED | D5 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| LED 2 LED | D6 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |
| LED 3 LED | D7 → 220 Ω → LED uzun bacak (anot); kısa bacak (katot) → GND. |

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

**LED 1 LED (D5, alt yarı)**

- [ ] Arduino D5 → f15
- [ ] LED uzun bacak (anot +) i15, kısa bacak (katot) i16
- [ ] 220 Ω direnç: j16 → alt − ray

**LED 2 LED (D6, alt yarı)**

- [ ] Arduino D6 → f18
- [ ] LED uzun bacak (anot +) i18, kısa bacak (katot) i19
- [ ] 220 Ω direnç: j19 → alt − ray

**LED 3 LED (D7, alt yarı)**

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

**LED 1 LED (D5)**

- [ ] Arduino D5 → b16
- [ ] 220 Ω direnç: d16 – d20
- [ ] LED uzun bacak (anot +) e20, kısa bacak (katot) e21
- [ ] Kablo: a21 → üst − ray

**LED 2 LED (D6)**

- [ ] Arduino D6 → b23
- [ ] 220 Ω direnç: d23 – d27
- [ ] LED uzun bacak (anot +) e27, kısa bacak (katot) e28
- [ ] Kablo: a28 → üst − ray

**LED 3 LED (D7)**

- [ ] Arduino D7 → b30
- [ ] 220 Ω direnç: d30 – d34
- [ ] LED uzun bacak (anot +) e34, kısa bacak (katot) e35
- [ ] Kablo: a35 → üst − ray

## Kod

Arduino IDE'de `P2_LevelBar.ino` dosyasını aç. ID satırındaki öğrenci numarasını ve değerleri sınav kartındakilerle değiştir.

## Kontrol adımları

1. Potu tamamen sola çevir: tüm LED'ler sönük.
2. Yavaşça sağa çevir: sırayla LED 1, LED 2, LED 3 yanar.
3. İki LED yanarken butona bas ve potu çevir: çubuk değişmez.
4. Tekrar bas: çubuk potu takip eder.

## Try this — çözümler

### Çubuk yerine sadece en yüksek LED yansın ("dot" gösterge).

>= yerine == kullan.

```cpp
digitalWrite(led1, level == 1);
digitalWrite(led2, level == 2);
digitalWrite(led3, level == 3);
```

### Dördüncü LED ekle, aralığı dört eşit adıma böl.

Yeni LED için boş bir pin seç (örnek D4). map ile 0-4 arası seviye çıkar.

```cpp
int led4 = 4;                 // + setup'ta pinMode(led4, OUTPUT);

// loop() içinde:
level = map(value, 0, 1024, 0, 5);   // 0,1,2,3,4 eşit parçalar
digitalWrite(led1, level >= 1);
digitalWrite(led2, level >= 2);
digitalWrite(led3, level >= 3);
digitalWrite(led4, level >= 4);
```
