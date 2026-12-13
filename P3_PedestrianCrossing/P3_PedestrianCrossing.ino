// P3 Pedestrian Crossing
int potPin = A0;
int buttonPin = 2;
int redPin = 5;
int yellowPin = 6;
int greenPin = 7;

int YELLOW = 2000;          // sarı süresi (ms)

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(redPin, OUTPUT);
  pinMode(yellowPin, OUTPUT);
  pinMode(greenPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("ID 23091390000 P3 YELLOW=2000 RED=2000-6000");
  digitalWrite(greenPin, HIGH);        // beklemede yeşil
}

void loop() {
  if (digitalRead(buttonPin) == LOW) {
    int value = analogRead(potPin);
    int redTime = map(value, 0, 1023, 2000, 6000);
    Serial.print("Red time: ");
    Serial.println(redTime);

    digitalWrite(greenPin, LOW);
    digitalWrite(yellowPin, HIGH);
    delay(YELLOW);
    digitalWrite(yellowPin, LOW);

    digitalWrite(redPin, HIGH);
    delay(redTime);
    digitalWrite(redPin, LOW);

    digitalWrite(greenPin, HIGH);
  }
}
