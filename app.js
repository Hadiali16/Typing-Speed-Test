import paragraphs from './paragraphs.js';

const Box = document.querySelector(".para-box");
const Input = document.querySelector(".input-text");
const timeSlot = document.querySelector(".time-slot");
const message = document.querySelector(".msg");
const rate = document.querySelector(".rating");

let correct = 0;
let wrong = 0;
let count = 60;
let timerStarted = false;
let countdown;

// ✅ Pick random paragraph first
let randomNum = Math.floor(Math.random() * 500);

// ✅ Wrap characters in spans
Box.innerHTML = paragraphs[randomNum]
  .split("")
  .map(char => `<span>${char}</span>`)
  .join("");

const spans = Box.querySelectorAll("span");

Input.addEventListener("input", () => {
  let value = Input.value;

  // ✅ Start timer only once
  if (!timerStarted) {
    timerStarted = true;
    countdown = setInterval(() => {
      count--;
      timeSlot.innerText = "00:" + (count < 10 ? "0" + count : count);

      if (count === 0) {
        clearInterval(countdown);
        Input.disabled = true;
        timeSlot.innerText = "Time's up!";

        let cps = correct / 60;

        let rating = "";
        if (cps < 1) {
          rating = "Very Slow 😢";
        } else if (cps < 2) {
          rating = "Slow 😐";
        } else if (cps < 3) {
          rating = "Normal 🙂";
        } else if (cps < 4) {
          rating = "Fast 😃";
        } else {
          rating = "Excellent 🚀🔥";
        }

        message.innerText = `Your CPS (Characters Per Second) is ${cps.toFixed(2)} | Correct: ${correct}, Wrong: ${wrong}`;
        rate.innerText = "Your Speed is " + rating;

        // 🔽 Smooth scroll to results
        message.scrollIntoView({ behavior: "smooth" });
      }
    }, 1000);
  }

  // ✅ Highlight characters live
  spans.forEach((span, index) => {
    if (value[index] == null) {
      span.style.color = "black"; // not typed yet
    } else if (value[index] === span.innerText) {
      span.style.color = "green"; // correct
    } else {
      span.style.color = "red";   // wrong
    }
  });

  // ✅ Count correct/wrong only for current character
  let currentIndex = value.length - 1;
  if (currentIndex >= 0) {
    if (value[currentIndex] === spans[currentIndex].innerText) {
      correct++;
    } else {
      wrong++;
    }
  }
});
