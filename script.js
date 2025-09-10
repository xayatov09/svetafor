const lights = {
  red: { duration: 5, element: document.getElementById("red"), timer: document.getElementById("red-timer") },
  yellow: { duration: 2, element: document.getElementById("yellow"), timer: document.getElementById("yellow-timer") },
  green: { duration: 4, element: document.getElementById("green"), timer: document.getElementById("green-timer") }
};

const sequence = ["red", "yellow", "green", "yellow"];
let current = 0;

function startLight(colorName) {
  for (let key in lights) {
    lights[key].element.classList.remove("on");
    lights[key].timer.textContent = "";
  }

  const light = lights[colorName];
  light.element.classList.add("on");

  let timeLeft = light.duration;
  light.timer.textContent = timeLeft;

  const countdown = setInterval(() => {
    timeLeft--;
    light.timer.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(countdown);
      current = (current + 1) % sequence.length;
      startLight(sequence[current]);
    }
  }, 1000);
}

startLight(sequence[current]);
