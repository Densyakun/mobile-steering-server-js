import { vJoy, vJoyDevice } from 'vjoy';

if (!vJoy.isEnabled()) {
  console.log("vJoy is not enabled.");
  process.exit();
}

let device = vJoyDevice.create(1);

// 値が0の場合はマッピングされない
const keyMap = {
  "16": 1, // Shift up
  "17": 2, // Shift down
  "74": 0, // J
  "75": 0, // K
  "76": 0, // L
  "72": 0, // H
  "70": 0, // F
  "69": 0, // E
  "32": 0, // Space
  "ML": 3, // Mouse left
  "MR": 4, // Mouse right
  "LB": 5, // 91
  "RB": 6, // 93
};

const on: { [key: string]: boolean } = {};

export function onClose() {
  if (!device) return;

  for (const key in on)
    if (keyMap[key] && keyMap[key] !== 0)
      device.buttons[keyMap[key]].set(true);
}

export function onMessage(s: string) {
  if (!device) return;

  if (s.slice(0, 2) === "ST") {
    device.axes.X.set(Math.round((parseFloat(s.slice(2)) + 1) * 32768 / 2 + 1));
  } else {
    const key = s.slice(0, s.length - 1);
    if (keyMap[key] === 0) return;

    let on__ = !!on[key];

    const on_ = s[s.length - 1];
    if (on_ == '2') {
      if (on__) return;

      on[key] = true;
      device.buttons[keyMap[key]].set(true);

      setTimeout(() => {
        if (!on[key]) return;

        on[key] = false;
        device.buttons[keyMap[key]].set(false);
      }, 50);
    } else if (on_ == '1') {
      if (!on__) {
        on[key] = true;
        device.buttons[keyMap[key]].set(true);
      }
    } else if (on_ == '0' && on__) {
      on[key] = false;
      device.buttons[keyMap[key]].set(false);
    }
  }
}