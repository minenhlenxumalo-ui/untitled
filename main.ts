input.onGesture(Gesture.Shake, function () {
    led.unplot(2, 10)
    if (true) {
        radio.sendNumber(0)
    } else {
        servos.P1.stop()
    }
})
