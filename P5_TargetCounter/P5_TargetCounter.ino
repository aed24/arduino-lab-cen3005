// P5 Target Counter
int potPin = A0;
int buttonPin = 2;
int bit0 = 5;
int bit1 = 6;
int bit2 = 7;

int count = 0;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(bit0, OUTPUT);
  pinMode(bit1, OUTPUT);
  pinMode(bit2, OUTPUT);
  Serial.begin(9600);
  Serial.println("ID 23091390000 P5 TARGET=1-7 BLINKS=3");
}

void showCount() {
  digitalWrite(bit0, count & 1);          // en sağ bit
  digitalWrite(bit1, (count >> 1) & 1);
  digitalWrite(bit2, (count >> 2) & 1);
}

void setAll(int v) {
  digitalWrite(bit0, v);
  digitalWrite(bit1, v);
  digitalWrite(bit2, v);
}

void loop() {
  int target = map(analogRead(potPin), 0, 1024, 1, 8);  // 1..7 eşit aralık

  if (digitalRead(buttonPin) == LOW) {
    count = count + 1;
    Serial.print("Count: ");
    Serial.print(count);
    Serial.print(" Target: ");
    Serial.println(target);
    showCount();
    delay(300);

    if (count >= target) {               // hedefe ulaşıldı
      for (int i = 0; i < 3; i++) {
        setAll(HIGH);
        delay(200);
        setAll(LOW);
        delay(200);
      }
      count = 0;
      showCount();
    }
  }
}
