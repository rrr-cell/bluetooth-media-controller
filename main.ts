bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})
input.onButtonPressed(Button.A, function () {
    media.sendCode(media.keys(media._MediaKey.vol_up))
})
input.onGesture(Gesture.TiltLeft, function () {
    media.sendCode(media.keys(media._MediaKey.previous))
})
input.onButtonPressed(Button.AB, function () {
	
})
input.onButtonPressed(Button.B, function () {
    media.sendCode(media.keys(media._MediaKey.vol_down))
})
input.onGesture(Gesture.TiltRight, function () {
    media.sendCode(media.keys(media._MediaKey.next))
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    media.sendCode(media.keys(media._MediaKey.playPause))
})
basic.forever(function () {
    media.startMediaService()
})
