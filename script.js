let startTime, updatedTime, difference, tInterval;
let running = false;

const display = document.getElementById("display");

function start() {
  if (!running) {
    startTime = new Date().getTime() - (difference || 0);
    tInterval = setInterval(updateTime, 10);
    running = true;
  }
}

function stop() {
  if (running) {
    clearInterval(tInterval);
    difference = new Date().getTime() - startTime;
    running = false;
  }
}

function reset() {
  clearInterval(tInterval);
  running = false;
  difference = 0;
  display.textContent = "00:00:00.00";
}

function updateTime() {
  updatedTime = new Date().getTime() - startTime;
  let hrs = Math.floor(updatedTime / (1000 * 60 * 60));
  let mins = Math.floor((updatedTime % (1000 * 60 * 60)) / (1000 * 60));
  let secs = Math.floor((updatedTime % (1000 * 60)) / 1000);
  let ms = Math.floor((updatedTime % 1000) / 10);

  display.textContent =
    (hrs < 10 ? "0" + hrs : hrs) + ":" +
    (mins < 10 ? "0" + mins : mins) + ":" +
    (secs < 10 ? "0" + secs : secs) + "." +
    (ms < 10 ? "0" + ms : ms);
}

function saveTime() {
  if (!difference) {
    alert("Start and stop the stopwatch before saving.");
    return;
  }

  const label = prompt("Enter a name for this saved time:");
  if (!label) return;

  const savedTime = display.textContent;
  const history = JSON.parse(localStorage.getItem("stopwatchHistory")) || [];

  history.push({ label, time: savedTime });
  localStorage.setItem("stopwatchHistory", JSON.stringify(history));

  alert("Time saved!");
}
