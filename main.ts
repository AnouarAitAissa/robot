// Seguidor de línea negra - Cutebot Elecfreaks
// Los sensores de línea del Cutebot: P13 (izquierdo) y P14 (derecho)
// 0 = detecta negro (línea), 1 = detecta blanco (fondo)

basic.forever(function () {
    let sensorIzq = pins.digitalReadPin(DigitalPin.P13)
    let sensorDer = pins.digitalReadPin(DigitalPin.P14)

    if (sensorIzq == 0 && sensorDer == 0) {
        // Los dos sobre la línea → ir recto
        pins.analogWritePin(AnalogPin.P1, 512)  // Motor izquierdo adelante
        pins.analogWritePin(AnalogPin.P2, 512)  // Motor derecho adelante

    } else if (sensorIzq == 0 && sensorDer == 1) {
        // Solo izquierdo en línea → girar izquierda
        pins.analogWritePin(AnalogPin.P1, 200)
        pins.analogWritePin(AnalogPin.P2, 700)

    } else if (sensorIzq == 1 && sensorDer == 0) {
        // Solo derecho en línea → girar derecha
        pins.analogWritePin(AnalogPin.P1, 700)
        pins.analogWritePin(AnalogPin.P2, 200)

    } else {
        // Ninguno en línea → parar
        pins.analogWritePin(AnalogPin.P1, 0)
        pins.analogWritePin(AnalogPin.P2, 0)
    }
})