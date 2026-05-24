let startTime;
let updatedTime;
let difference = 0;
let timerInterval;
let running = false;
let laps = [];

const timeDisplay = document.getElementById("time");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const lapButton = document.getElementById("lap");
const lapsList = document.getElementById("laps");

function updateTime() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;
  let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  let minutes = Math.floor((difference / (1000 * 60)) % 60);
  let seconds = Math.floor((difference / 1000) % 60);

  timeDisplay.innerHTML = 
    `${hours < 10 ? "0" + hours : hours}:` +
    `${minutes < 10 ? "0" + minutes : minutes}:` +
    `${seconds < 10 ? "0" + seconds : seconds}`;
}

startButton.addEventListener("click", () => {
  if (!running) {
    startTime = new Date().getTime() - difference;
    timerInterval = setInterval(updateTime, 1000);
    running = true;
  }
});

pauseButton.addEventListener("click", () => {
  clearInterval(timerInterval);
  running = false;
});

resetButton.addEventListener("click", () => {
  clearInterval(timerInterval);
  running = false;
  difference = 0;
  timeDisplay.innerHTML = "00:00:00";
  laps = [];
  lapsList.innerHTML = "";
});

lapButton.addEventListener("click", () => {
  if (running) {
    laps.push(timeDisplay.innerHTML);
    const lapItem = document.createElement("li");
    lapItem.textContent = `Lap ${laps.length}: ${timeDisplay.innerHTML}`;
    lapsList.appendChild(lapItem);
  }
});
