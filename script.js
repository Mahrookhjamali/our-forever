
// Password
function unlockWebsite() {
  const enteredPassword = document.getElementById("password").value;
  const correctPassword = "17-10-2026";

  if (enteredPassword === correctPassword) {
    document.getElementById("password-screen").classList.add("hidden");
    document.getElementById("main-content").classList.remove("hidden");
    window.scrollTo(0, 0);
  } else {
    document.getElementById("password-error").textContent =
      "Oops! That's not our special date. Try again! ♡";
  }
}

// Scroll to section
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({
    behavior: "smooth"
  });
}

// Gift messages

const gifts = [

  "You are still my favourite notification, my favourite person and my favourite little distraction. 🎀",

  "If I could keep one moment on repeat, it would be every little moment that has you in it. You make my ordinary days feel special. 💌",

  "No matter how busy life gets, I hope we never stop making time for each other. 🤍",

  "My wish? More conversations, silly arguments, endless laughter and a lifetime of little memories with you. 🌙",

  "Ahem! Gentleman, I have a tiny complaint! 🥺 You don't love me like you used to. You don't call me 'Meri Jaan' or 'Hoor-e-Pareshan' like before, and what happened to those sweet 'I love yous'? Have they gone on vacation? 😒 I miss my old-fashioned pampering, cute names and extra attention. Please renew my love subscription! 😂💗"

];


function openGift(index) {
  document.getElementById("gift-message").textContent = gifts[index];
}

// NO button
let noClicks = 0;

const noMessages = [
  "Are you sure? 🥺",
  "Think again, Gentleman! 😉",
  "That button is not your friend! 😂",
  "Nice try! Choose YES! 💗",
  "Okay, I am taking this option away! 🤭"
];

function moveNo() {
  const noButton = document.getElementById("no-button");

  noClicks++;

  if (noClicks >= 6) {
    noButton.style.display = "none";
    return;
  }

  noButton.textContent = noMessages[noClicks - 1];
  noButton.style.transform =
    `translate(${Math.random() * 100 - 50}px, ${Math.random() * 70 - 35}px)`;
}

// YES button

function sayYes() {
  const finalSection = document.querySelector(".final-section");
  const yesScreen = document.getElementById("yes-screen");

  if (finalSection && yesScreen) {
    finalSection.style.display = "none";
    yesScreen.classList.remove("hidden");

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });
  }
}
