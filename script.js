let startTime, updatedTime, difference, tInterval;
let running = false;
let lapCount = 0;

const display = document.getElementById('display');
const laps = document.getElementById('laps');
const startBtn = document.getElementById('startBtn');

function startStopwatch() {
  if (!running) {
    startTime = new Date().getTime() - (difference || 0);
    tInterval = setInterval(updateTime, 10);
    running = true;
    startBtn.textContent = "Running...";
    startBtn.disabled = true;
  }
}

function pauseStopwatch() {
  if (running) {
    clearInterval(tInterval);
    difference = new Date().getTime() - startTime;
    running = false;
    startBtn.textContent = "Resume";
    startBtn.disabled = false;
  }
}

function resetStopwatch() {
  clearInterval(tInterval);
  display.textContent = '00:00:00.000';
  difference = 0;
  running = false;
  laps.innerHTML = '';
  lapCount = 0;
  startBtn.textContent = "Start";
  startBtn.disabled = false;
}

function updateTime() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;

  let hours = Math.floor(difference / 3600000);
  let minutes = Math.floor((difference % 3600000) / 60000);
  let seconds = Math.floor((difference % 60000) / 1000);
  let milliseconds = difference % 1000;

  display.textContent =
    `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(milliseconds, 3)}`;
}

function pad(unit, digits = 2) {
  return unit.toString().padStart(digits, '0');
}

function lapTime() {
  if (running) {
    lapCount++;
    const li = document.createElement('li');
    li.textContent = `Lap ${lapCount} - ${display.textContent}`;
    laps.appendChild(li);
  }
}
