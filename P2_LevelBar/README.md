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

**LED 1 LED (D5)**

- [ ] Arduino D5 → b15
- [ ] 220 Ω direnç: d15 – d18
- [ ] LED uzun bacak (anot +) e18, kısa bacak (katot) e19
- [ ] Kablo: a19 → üst − ray

**LED 2 LED (D6)**

- [ ] Arduino D6 → b22
- [ ] 220 Ω direnç: d22 – d25
- [ ] LED uzun bacak (anot +) e25, kısa bacak (katot) e26
- [ ] Kablo: a26 → üst − ray

**LED 3 LED (D7)**

- [ ] Arduino D7 → b29
- [ ] 220 Ω direnç: d29 – d32
- [ ] LED uzun bacak (anot +) e32, kısa bacak (katot) e33
- [ ] Kablo: a33 → üst − ray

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
