let timer;
let seconds = 0;

function updateTime() {
  seconds++;

  let hrs = Math.floor(seconds / 3600);
  let mins = Math.floor((seconds % 3600) / 60);
  let secs = seconds % 60;

  hrs = hrs < 10 ? "0" + hrs : hrs;
  mins = mins < 10 ? "0" + mins : mins;
  secs = secs < 10 ? "0" + secs : secs;

  document.getElementById("time").textContent = `${hrs}:${mins}:${secs}`;
}

function start() {
  if (!timer) {
    timer = setInterval(updateTime, 1000);
  }
}

function pause() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  clearInterval(timer);
  timer = null;
  seconds = 0;
  document.getElementById("time").textContent = "00:00:00";
}
