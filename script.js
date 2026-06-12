let selectedMood = "";
let selectedEmoji = "";

const quotes = [
  "Tidak apa-apa merasa lelah. Yang penting, jangan lupa memberi ruang untuk diri sendiri.",
  "Hari yang berat bukan berarti kamu lemah. Kamu hanya butuh waktu untuk bernapas.",
  "Satu langkah kecil tetap berarti, terutama saat berada jauh dari rumah.",
  "Jaga pikiranmu seperti kamu menjaga kapal tetap aman.",
  "Istirahat bukan malas, tapi bagian dari menjaga diri."
];

function showGreeting() {
  const hour = new Date().getHours();
  let greeting = "";

  if (hour >= 5 && hour < 11) {
    greeting = "Selamat pagi, Sailor!";
  } else if (hour >= 11 && hour < 15) {
    greeting = "Selamat siang, Sailor!";
  } else if (hour >= 15 && hour < 18) {
    greeting = "Selamat sore, Sailor!";
  } else {
    greeting = "Selamat malam, Sailor!";
  }

  document.getElementById("greetingText").innerText = greeting;
}

function showDateAndQuote() {
  const today = new Date();

  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  };

  document.getElementById("todayDate").innerText =
    today.toLocaleDateString("id-ID", options);

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("dailyQuote").innerText = `"${randomQuote}"`;
}

function chooseMood(mood, emoji) {
  selectedMood = mood;
  selectedEmoji = emoji;

  document.getElementById("selectedMood").innerText =
    `Mood hari ini: ${emoji} ${mood}`;
}

function saveMood() {
  const note = document.getElementById("moodNote").value;
  const date = new Date().toLocaleDateString("id-ID");

  if (selectedMood === "") {
    alert("Pilih mood terlebih dahulu.");
    return;
  }

  if (note.trim() === "") {
    alert("Tulis catatan singkat terlebih dahulu.");
    return;
  }

  const moodData = {
    date: date,
    mood: selectedMood,
    emoji: selectedEmoji,
    note: note
  };

  localStorage.setItem("moodData", JSON.stringify(moodData));

  displayMood();
  alert("Mood berhasil disimpan.");
}

function displayMood() {
  const savedData = localStorage.getItem("moodData");

  if (savedData) {
    const data = JSON.parse(savedData);

    document.getElementById("moodResult").innerHTML = `
      <strong>Tanggal:</strong> ${data.date}<br>
      <strong>Mood:</strong> ${data.emoji} ${data.mood}<br>
      <strong>Catatan:</strong> ${data.note}
    `;
  }
}

function saveHabit() {
  const habits = document.querySelectorAll(".habit");
  let selectedHabits = [];

  habits.forEach(function(habit) {
    if (habit.checked) {
      selectedHabits.push(habit.value);
    }
  });

  if (selectedHabits.length === 0) {
    alert("Pilih minimal satu habit terlebih dahulu.");
    return;
  }

  const date = new Date().toLocaleDateString("id-ID");

  const habitData = {
    date: date,
    habits: selectedHabits
  };

  localStorage.setItem("habitData", JSON.stringify(habitData));

  displayHabit();
  alert("Habit berhasil disimpan.");
}

function displayHabit() {
  const savedHabit = localStorage.getItem("habitData");

  if (savedHabit) {
    const data = JSON.parse(savedHabit);

    let habitList = "<ul>";

    data.habits.forEach(function(habit) {
      habitList += `<li>${habit}</li>`;
    });

    habitList += "</ul>";

    document.getElementById("habitResult").innerHTML = `
      <strong>Tanggal:</strong> ${data.date}<br>
      <strong>Habit yang dilakukan:</strong>
      ${habitList}
    `;
  }
}

function startBreathing() {
  const circle = document.getElementById("breathingCircle");
  const text = document.getElementById("breathingText");

  circle.classList.remove("expand", "shrink");

  text.innerText = "Tarik napas perlahan...";
  circle.innerText = "Tarik";
  circle.classList.add("expand");

  setTimeout(function() {
    text.innerText = "Tahan napas sebentar...";
    circle.innerText = "Tahan";
  }, 3000);

  setTimeout(function() {
    text.innerText = "Buang napas perlahan...";
    circle.innerText = "Buang";
    circle.classList.remove("expand");
    circle.classList.add("shrink");
  }, 6000);

  setTimeout(function() {
    text.innerText = "Selesai. Ulangi lagi jika masih merasa tegang.";
    circle.innerText = "Selesai";
    circle.classList.remove("shrink");
  }, 10000);
}

window.onload = function() {
  showGreeting();
  showDateAndQuote();
  displayMood();
  displayHabit();
};