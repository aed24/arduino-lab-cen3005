// P7 Metronome
int potPin = A0;
int buttonPin = 2;
int beatPin = 5;      // yeşil
int accentPin = 6;    // kırmızı
int buzzerPin = 8;

int FLASH = 50;       // LED + buzzer süresi (ms)
int ACCENT = 4;       // her kaçıncı vuruş vurgulu

int state = 0;        // 0 = durdu, 1 = çalışıyor
int beat = 0;
unsigned long lastBeat = 0;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(beatPin, OUTPUT);
  pinMode(accentPin, OUTPUT);
  pinMode(buzzerPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("ID 23091390000 P7 BPM=60-180 ACCENT=4");
}

void loop() {
  if (digitalRead(buttonPin) == LOW) {
    if (state == 0) {
      state = 1;
      beat = 0;
    } else {
      state = 0;
    }
    delay(300);
  }

  if (state == 1) {
    int bpm = map(analogRead(potPin), 0, 1023, 60, 180);
    unsigned long interval = 60000UL / bpm;

    if (millis() - lastBeat >= interval) {   // vuruş zamanı
      lastBeat = millis();
      beat = beat + 1;
      digitalWrite(beatPin, HIGH);
      digitalWrite(buzzerPin, HIGH);
      if (beat % ACCENT == 0) {
        digitalWrite(accentPin, HIGH);
      }
      delay(FLASH);
      digitalWrite(beatPin, LOW);
      digitalWrite(buzzerPin, LOW);
      digitalWrite(accentPin, LOW);
    }
  }
}
