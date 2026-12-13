// P2 Level Bar
int potPin = A0;
int buttonPin = 2;
int led1 = 5;
int led2 = 6;
int led3 = 7;

int state = 0;    // 0 = takip et, 1 = dondur (hold)
int level = 0;    // kaç LED yanacak (0-3)

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(led1, OUTPUT);
  pinMode(led2, OUTPUT);
  pinMode(led3, OUTPUT);
  Serial.begin(9600);
  Serial.println("ID 23091390000 P2 L1=250 L2=500 L3=750");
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

  if (state == 0) {               // donmuş değilse yeni seviye hesapla
    int value = analogRead(potPin);
    level = 0;
    if (value > 250) level = 1;
    if (value > 500) level = 2;
    if (value > 750) level = 3;
  }

  digitalWrite(led1, level >= 1);
  digitalWrite(led2, level >= 2);
  digitalWrite(led3, level >= 3);
}
