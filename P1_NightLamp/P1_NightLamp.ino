// P1 Night Lamp
int ldrPin = A0;
int buttonPin = 2;
int lampPin = 5;     // sarı LED
int statusPin = 6;   // yeşil LED
int buzzerPin = 8;

int T = 400;         // eşik: altı = karanlık
int BEEP = 100;      // bip süresi (ms)

int state = 0;       // 0 = sistem kapalı, 1 = açık
int lampOn = 0;      // lambanın bir önceki durumu

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(lampPin, OUTPUT);
  pinMode(statusPin, OUTPUT);
  pinMode(buzzerPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("ID 23091390000 P1 T=400 BEEP=100");
}

void loop() {
  if (digitalRead(buttonPin) == LOW) {   // butona basıldı
    if (state == 0) {
      state = 1;
    } else {
      state = 0;
    }
    delay(300);                          // tek basış = tek sayım
  }
  digitalWrite(statusPin, state);

  int light = analogRead(ldrPin);
  int newLamp = 0;
  if (state == 1 && light < T) {
    newLamp = 1;
  }

  if (newLamp == 1 && lampOn == 0) {     // lamba ŞİMDİ yandı
    digitalWrite(lampPin, HIGH);
    digitalWrite(buzzerPin, HIGH);
    delay(BEEP);
    digitalWrite(buzzerPin, LOW);
  }
  lampOn = newLamp;
  digitalWrite(lampPin, lampOn);
}
