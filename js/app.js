// =========================================================
// Stage 4: Main Application Controller (UI, Warnings & Logs)
// =========================================================

// 1. Grab references to DOM elements
const startBtn = document.getElementById("btn-start");
const stopBtn = document.getElementById("btn-stop");
const resetBtn = document.getElementById("btn-reset");

const statusDot = document.getElementById("status-dot");
const deviceStatus = document.getElementById("device-status");

const tempCard = document.getElementById("temp-card");
const tempValue = document.getElementById("temp-value");
const voltageValue = document.getElementById("voltage-value");
const cpuValue = document.getElementById("cpu-value");

const thresholdInput = document.getElementById("temp-threshold");
const warningBanner = document.getElementById("warning-banner");
const warningMessage = document.getElementById("warning-message");

// 2. Application state
const UPDATE_INTERVAL_MS = 1000; // Update every 1 second
const DEFAULT_THRESHOLD = 75;
let timerId = null;
let isDeviceOnline = false;
let isOverTemp = false;

/**
 * Reads the user's temperature threshold, falling back to DEFAULT_THRESHOLD.
 */
function getThreshold() {
  const value = parseFloat(thresholdInput.value);
  return Number.isNaN(value) ? DEFAULT_THRESHOLD : value;
}

/**
 * Updates the Online/Offline indicator, button states, and logs status changes.
 */
function setDeviceStatus(nextOnline) {
  if (isDeviceOnline === nextOnline) {
    return;
  }

  isDeviceOnline = nextOnline;

  if (isDeviceOnline) {
    deviceStatus.textContent = "Online";
    statusDot.classList.remove("offline");
    statusDot.classList.add("online");
    startBtn.disabled = true;
    stopBtn.disabled = false;
    EventLogger.log("Device status changed: Online.", "status");
  } else {
    deviceStatus.textContent = "Offline";
    statusDot.classList.remove("online");
    statusDot.classList.add("offline");
    startBtn.disabled = false;
    stopBtn.disabled = true;
    EventLogger.log("Device status changed: Offline.", "status");
  }
}

/**
 * Displays the warning banner and highlights the temperature card.
 */
function showWarningUI(temperature, threshold) {
  warningMessage.textContent = `Temperature (${temperature.toFixed(1)} °C) exceeded threshold (${threshold} °C)!`;
  warningBanner.classList.remove("hidden");
  tempCard.classList.add("card-warning");
}

/**
 * Hides the warning banner and restores normal card styling.
 */
function clearWarningUI() {
  warningBanner.classList.add("hidden");
  tempCard.classList.remove("card-warning");
}

/**
 * Checks temperature against the threshold and handles state transitions.
 */
function checkTemperatureWarning(temperature) {
  const threshold = getThreshold();

  if (temperature > threshold) {
    showWarningUI(temperature, threshold);

    if (!isOverTemp) {
      isOverTemp = true;
      EventLogger.log(
        `Temperature warning: ${temperature.toFixed(1)} °C exceeded ${threshold} °C.`,
        "warning"
      );
    }
  } else {
    clearWarningUI();

    if (isOverTemp) {
      isOverTemp = false;
      EventLogger.log(
        `Temperature returned to normal: ${temperature.toFixed(1)} °C.`,
        "info"
      );
    }
  }
}

/**
 * Displays the latest simulated sensor values and checks for warnings.
 */
function updateReadingsUI(readings) {
  tempValue.textContent = readings.temperature.toFixed(1);
  voltageValue.textContent = readings.voltage.toFixed(2);
  cpuValue.textContent = Math.round(readings.cpuUsage);

  checkTemperatureWarning(readings.temperature);
}

/**
 * Clears the displayed sensor values back to "--".
 */
function clearReadingsUI() {
  tempValue.textContent = "--";
  voltageValue.textContent = "--";
  cpuValue.textContent = "--";
}

/**
 * Starts periodic simulation updates.
 */
function startMonitoring() {
  if (timerId !== null) {
    return;
  }

  EventLogger.log("Device started.", "info");
  setDeviceStatus(true);

  updateReadingsUI(DeviceSimulator.step());

  timerId = setInterval(() => {
    const readings = DeviceSimulator.step();
    updateReadingsUI(readings);
  }, UPDATE_INTERVAL_MS);
}

/**
 * Stops periodic simulation updates.
 */
function stopMonitoring() {
  if (timerId === null) {
    return;
  }

  clearInterval(timerId);
  timerId = null;
  EventLogger.log("Device stopped.", "info");
  setDeviceStatus(false);
}

/**
 * Stops monitoring, resets simulator state, warnings, and logs.
 */
function resetDashboard() {
  stopMonitoring();
  DeviceSimulator.reset();
  clearReadingsUI();
  clearWarningUI();
  isOverTemp = false;
  EventLogger.clear();
  EventLogger.log("Device reset.", "info");
}

// 3. Wire up event listeners
startBtn.addEventListener("click", startMonitoring);
stopBtn.addEventListener("click", stopMonitoring);
resetBtn.addEventListener("click", resetDashboard);

thresholdInput.addEventListener("change", () => {
  EventLogger.log(`Temperature threshold set to ${getThreshold()} °C.`, "info");
});
