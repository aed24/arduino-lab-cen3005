// P6 Parking Barrier
#include <Servo.h>

int potPin = A0;
int buttonPin = 2;
int greenPin = 5;
int redPin = 6;
int servoPin = 9;

Servo barrier;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(greenPin, OUTPUT);
  pinMode(redPin, OUTPUT);
  barrier.attach(servoPin);
  Serial.begin(9600);
  Serial.println("ID 23091390000 P6 OPEN=90 TIME=2000-8000");
  barrier.write(0);                 // kapalı
  digitalWrite(redPin, HIGH);
}

void loop() {
  if (digitalRead(buttonPin) == LOW) {
    int openTime = map(analogRead(potPin), 0, 1023, 2000, 8000);
    Serial.print("Open time: ");
    Serial.println(openTime);

    barrier.write(90);              // aç
    digitalWrite(redPin, LOW);
    digitalWrite(greenPin, HIGH);

    delay(openTime);

    barrier.write(0);               // kapat
    digitalWrite(greenPin, LOW);
    digitalWrite(redPin, HIGH);
  }
}
