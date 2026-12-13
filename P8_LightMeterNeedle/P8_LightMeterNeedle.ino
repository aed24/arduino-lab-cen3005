// P8 Light Meter Needle
#include <Servo.h>

int ldrPin = A0;
int buttonPin = 2;
int holdPin = 5;      // sarı
int warnPin = 6;      // kırmızı
int servoPin = 9;

int T = 700;          // uyarı eşiği

Servo needle;
int state = 0;        // 0 = izle, 1 = dondur (hold)

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(holdPin, OUTPUT);
  pinMode(warnPin, OUTPUT);
  needle.attach(servoPin);
  Serial.begin(9600);
  Serial.println("ID 23091390000 P8 T=700");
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
  digitalWrite(holdPin, state);

  int light = analogRead(ldrPin);
  if (state == 0) {
    int angle = map(light, 0, 1023, 0, 180);
    needle.write(angle);
  }

  digitalWrite(warnPin, light > T);   // hold'da da çalışır
  delay(15);                          // servoya zaman tanı
}
