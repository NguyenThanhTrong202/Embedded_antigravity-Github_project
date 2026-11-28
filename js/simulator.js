// =========================================================
// Stage 2: Embedded Device Simulator (Pure Logic, No UI)
// =========================================================

const DeviceSimulator = (() => {
  const INITIAL_STATE = {
    temperature: 42.0, // °C
    voltage: 3.30,     // V
    cpuUsage: 25       // %
  };

  let state = { ...INITIAL_STATE };

  /**
   * Keeps a number within [min, max] bounds.
   */
  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  /**
   * Returns a random number between -range and +range.
   */
  function randomDelta(range) {
    return (Math.random() * 2 - 1) * range;
  }

  /**
   * Advances the simulation by one tick and returns the new readings.
   */
  function step() {
    state.temperature = clamp(state.temperature + randomDelta(2.5), 30.0, 85.0);
    state.voltage = clamp(state.voltage + randomDelta(0.05), 3.10, 3.50);
    state.cpuUsage = clamp(state.cpuUsage + randomDelta(8), 5, 95);

    return {
      temperature: state.temperature,
      voltage: state.voltage,
      cpuUsage: state.cpuUsage
    };
  }

  /**
   * Resets the simulated device back to its initial values.
   */
  function reset() {
    state = { ...INITIAL_STATE };
  }

  return {
    step,
    reset
  };
})();
