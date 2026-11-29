"use strict";

const states = {
  ready: {
    status: "Prêt à commencer",
    reminder: "Commencer le travail",
    actions: [
      ["mission", "Mission", "mission"],
      ["tour", "Tournée", "tour"],
      ["off", "Pas aujourd’hui", "off"]
    ]
  },
  working: {
    reminder: "Prendre une pause",
    actions: [
      ["pause", "Prendre une pause", "paused"],
      ["end", "Fin de journée", "ended"]
    ]
  },
  paused: {
    status: "En pause",
    reminder: "Fin de pause",
    actions: [
      ["resume", "Reprendre", "working"],
      ["end", "Fin de journée", "ended"]
    ]
  },
  ended: {
    status: "Journée terminée",
    actions: [["reset", "Recommencer", "ready"]]
  },
  off: {
    status: "Pas de travail aujourd’hui",
    actions: [["reset", "Recommencer", "ready"]]
  }
};

const workStatus = document.querySelector("#work-status");
const actions = document.querySelector("#actions");
const reminder = document.querySelector("#reminder");
const reminderActions = document.querySelector("#reminder-actions");
const reminderHeading = document.querySelector("#reminder-heading");
const reminderTime = document.querySelector("#reminder-time");
const reminderTimeLabel = document.querySelector("#reminder-time-label");
const testReminder = document.querySelector("#test-reminder");
let state = "ready";
let workLabel = "";
let lastScheduledMinute = "";

function showActions(container, items) {
  const buttons = items.map(([icon, label, next]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "action";
    const glyph = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    glyph.classList.add("icon");
    glyph.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(glyph.namespaceURI, "use");
    use.setAttribute("href", "#" + icon);
    glyph.append(use);
    button.append(glyph, document.createTextNode(label));
    button.addEventListener("click", () => {
      if (next === "mission" || next === "tour") {
        workLabel = label + " en cours";
        state = "working";
      } else {
        state = next;
      }
      if (reminder.open) reminder.close();
      render();
      actions.firstElementChild.focus();
    });
    return button;
  });
  container.replaceChildren(...buttons);
}

function render() {
  const screen = states[state];
  workStatus.textContent = screen.status || workLabel;
  showActions(actions, screen.actions);
  testReminder.hidden = !screen.reminder;
}

function playTestSignal() {
  if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const audio = new AudioContext();
  audio.resume().then(() => {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    const start = audio.currentTime;
    tone.frequency.value = 660;
    volume.gain.setValueAtTime(0.16, start);
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
    tone.connect(volume).connect(audio.destination);
    tone.onended = () => audio.close();
    tone.start(start);
    tone.stop(start + 0.35);
  }).catch(() => audio.close());
}

function showReminder({ test = false } = {}) {
  const screen = states[state];
  if (reminder.open || !screen.reminder) return;
  reminderHeading.textContent = screen.reminder;
  reminderTimeLabel.textContent = test ? "Rappel de test" : reminderTime.value;
  showActions(reminderActions, screen.actions);
  reminder.showModal();
  if (test) playTestSignal();
}

function checkStartTime() {
  if (state !== "ready" || document.hidden || !reminderTime.value) return;
  const now = new Date();
  const time = [now.getHours(), now.getMinutes()]
    .map(value => String(value).padStart(2, "0"))
    .join(":");
  const minute = now.toDateString() + " " + time;
  if (time === reminderTime.value && minute !== lastScheduledMinute) {
    lastScheduledMinute = minute;
    showReminder();
  }
}

testReminder.addEventListener("click", () => showReminder({ test: true }));
reminder.querySelector(".dismiss").addEventListener("click", () => reminder.close());
reminderTime.addEventListener("change", checkStartTime);
document.addEventListener("visibilitychange", checkStartTime);
setInterval(checkStartTime, 10000);
render();
checkStartTime();
