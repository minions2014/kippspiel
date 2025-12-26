input.onGesture(Gesture.TiltRight, function () {
    led.unplot(x, y)
    x += 1
    if (x > 4) {
        x = 4
    }
})
input.onGesture(Gesture.LogoUp, function () {
    led.unplot(x, y)
    y += 1
    if (y > 4) {
        y = 4
    }
})
input.onGesture(Gesture.TiltLeft, function () {
    led.unplot(x, y)
    x += -1
    if (x < 0) {
        x = 0
    }
})
input.onGesture(Gesture.LogoDown, function () {
    led.unplot(x, y)
    y += -1
    if (y < 0) {
        y = 0
    }
})
let x = 0
let y = 0
y = 2
x = 2
basic.forever(function () {
    led.plot(x, y)
})
