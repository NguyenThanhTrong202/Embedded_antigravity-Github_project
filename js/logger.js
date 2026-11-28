// =========================================================
// Stage 4: System Event Logger
// =========================================================

const EventLogger = (() => {
  const MAX_ENTRIES = 25;
  const logList = document.getElementById("event-logs");

  /**
   * Formats the current time as HH:MM:SS.
   */
  function getTimestamp() {
    return new Date().toLocaleTimeString();
  }

  /**
   * Adds a new timestamped entry to the System Event Logs panel.
   * Keeps at most MAX_ENTRIES visible by removing the oldest entry.
   */
  function log(message, type = "info") {
    const li = document.createElement("li");
    li.className = `log-entry ${type}`;

    const timeSpan = document.createElement("span");
    timeSpan.className = "log-time";
    timeSpan.textContent = `[${getTimestamp()}]`;

    const tagSpan = document.createElement("span");
    tagSpan.className = "log-tag";
    tagSpan.textContent = type.toUpperCase();

    const msgSpan = document.createElement("span");
    msgSpan.textContent = message;

    li.appendChild(timeSpan);
    li.appendChild(tagSpan);
    li.appendChild(msgSpan);
    logList.appendChild(li);

    // Enforce the maximum number of displayed log entries
    while (logList.children.length > MAX_ENTRIES) {
      logList.removeChild(logList.firstElementChild);
    }

    // Keep the newest entry in view
    logList.scrollTop = logList.scrollHeight;
  }

  /**
   * Removes all entries from the log list.
   */
  function clear() {
    logList.innerHTML = "";
  }

  return {
    log,
    clear
  };
})();
