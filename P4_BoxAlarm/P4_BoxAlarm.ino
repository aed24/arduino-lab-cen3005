// P4 Box Alarm
int ldrPin = A0;
int buttonPin = 2;
int armedPin = 5;    // yeşil
int alarmPin = 6;    // kırmızı
int buzzerPin = 8;

int T = 600;         // üstü = kapak açık (ışık var)
int BLINK = 200;

int state = 0;       // 0 = kapalı, 1 = kurulu

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(armedPin, OUTPUT);
  pinMode(alarmPin, OUTPUT);
  pinMode(buzzerPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("ID 23091390000 P4 T=600 BLINK=200");
}

void loop() {
  if (digitalRead(buttonPin) == LOW) {
    if (state == 0) {
      state = 1;
    } else {
      state = 0;
    }
    delay(300);
  }
  digitalWrite(armedPin, state);

  int light = analogRead(ldrPin);
  if (state == 1 && light > T) {      // alarm!
    digitalWrite(buzzerPin, HIGH);
    digitalWrite(alarmPin, HIGH);
    delay(BLINK);
    digitalWrite(alarmPin, LOW);
    delay(BLINK);
  } else {
    digitalWrite(alarmPin, LOW);
    digitalWrite(buzzerPin, LOW);
  }
}
