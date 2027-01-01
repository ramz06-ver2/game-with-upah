// Responsive keyboard & Web Gamepad input handler

export function createControls(handlers) {
  const keys = new Set();
  let lastGamepadInteract = false;
  let lastGamepadWork = false;
  let lastGamepadDash = false;
  let lastGamepadSwitch = false;

  function onKeyDown(e) {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(code)) {
      e.preventDefault();
    }

    const firstPress = !keys.has(code);
    keys.add(code);
    if (!firstPress) return;

    if (code === 'Space' || code === 'KeyK') handlers.onAction?.('interact');
    else if (code === 'KeyE' || code === 'KeyJ') handlers.onAction?.('work');
    else if (code === 'ShiftLeft' || code === 'ShiftRight' || code === 'KeyL') handlers.onAction?.('dash');
    else if (code === 'Tab' || code === 'KeyQ') handlers.onSwitchChef?.();
    else if (code === 'KeyM') handlers.onToggleMute?.();
  }

  function onKeyUp(e) {
    keys.delete(e.code);
  }

  function onBlur() {
    keys.clear();
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  function read() {
    let moveX = 0;
    let moveZ = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) moveX -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) moveX += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) moveZ -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) moveZ += 1;
    let workHold = keys.has('KeyE') || keys.has('KeyJ');

    // Web Gamepad API support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && pads[0];
    if (pad) {
      const gx = pad.axes[0] || 0;
      const gz = pad.axes[1] || 0;
      if (Math.abs(gx) > 0.2) moveX = gx;
      if (Math.abs(gz) > 0.2) moveZ = gz;

      const btnA = Boolean(pad.buttons[0]?.pressed);
      const btnX = Boolean(pad.buttons[2]?.pressed);
      const btnB = Boolean(pad.buttons[1]?.pressed);
      const btnY = Boolean(pad.buttons[3]?.pressed);

      if (btnA && !lastGamepadInteract) handlers.onAction?.('interact');
      if (btnX && !lastGamepadWork) handlers.onAction?.('work');
      if (btnB && !lastGamepadDash) handlers.onAction?.('dash');
      if (btnY && !lastGamepadSwitch) handlers.onSwitchChef?.();
      if (btnX) workHold = true;

      lastGamepadInteract = btnA;
      lastGamepadWork = btnX;
      lastGamepadDash = btnB;
      lastGamepadSwitch = btnY;
    }

    return { moveX, moveZ, workHold };
  }

  function dispose() {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('blur', onBlur);
  }

  return { read, dispose };
}
