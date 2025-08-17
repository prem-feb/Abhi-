// script.js — Final Firebase Config (Bhai ka Game)

// 🔥 Your Firebase Config (Sahi mila hai!)
const firebaseConfig = {
  apiKey: "AIzaSyDbjX6rhMVq2zuFtybW-7X-3vvrnSkEG2c",
  authDomain: "aj-ka-c9993.firebaseapp.com",
  databaseURL: "https://aj-ka-c9993-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aj-ka-c9993",
  storageBucket: "aj-ka-c9993.appspot.com",
  messagingSenderId: "581999112212",
  appId: "1:581999112212:web:225484ec7dfece7c25f701"
  // measurementId: "G-WTXXMMBVFF" → Analytics nahi chahiye
};

// Initialize Firebase
try {
  firebase.initializeApp(firebaseConfig);
} catch (e) {}
const database = firebase.database();

// DOM Elements
const coinsEl = document.getElementById("coins");
const myCodeEl = document.getElementById("myCode");
const categoryEl = document.getElementById("category");
const puzzleEl = document.getElementById("puzzle");
const timerEl = document.getElementById("timer");
const resultEl = document.getElementById("result");
const optionsEl = document.getElementById("options");

// User ID
const userId = localStorage.userId || "user_" + Math.floor(100000 + Math.random() * 900000);
localStorage.userId = userId;

let coins = 0;

// Load coins from Firebase
function loadCoins() {
  database.ref("users/" + userId).once("value")
    .then(snapshot => {
      const data = snapshot.val();
      coins = data ? data.coins : 0;
      coinsEl.innerText = `Coins: ${coins}`;
    })
    .catch(err => console.error("Load error:", err));
}

// Save coins to Firebase
function saveCoins() {
  database.ref("users/" + userId).set({ coins: coins, lastActive: Date.now() });
  coinsEl.innerText = `Coins: ${coins}`;
}

// Daily Bonus
document.getElementById("dailyBonus").addEventListener("click", () => {
  const lastBonus = localStorage.lastBonus ? parseInt(localStorage.lastBonus) : 0;
  const now = Date.now();

  if (now - lastBonus > 86400000) {
    coins += 20;
    saveCoins();
    alert("🎉 20 Coins mil gaye!");
    localStorage.lastBonus = now;
  } else {
    alert("Abhi nahi! Kal aaana.");
  }
});

// Referral System
document.getElementById("applyReferral").addEventListener("click", () => {
  const code = document.getElementById("friendCode").value.trim();
  if (code && code.startsWith("SPIN@")) {
    const refId = code.replace("SPIN@", "user_");
    database.ref("users/" + refId).once("value")
      .then(snapshot => {
        if (snapshot.exists()) {
          coins += 10;
          saveCoins();
          // Bonus to referrer
          const refData = snapshot.val();
          const refCoins = refData.coins || 0;
          database.ref("users/" + refId).set({ 
            coins: refCoins + 5, 
            lastActive: Date.now() 
          });
          alert("🎉 Referral Success! +10 Coins");
          document.getElementById("friendCode").value = "";
        } else {
          alert("❌ Invalid referral code!");
        }
      })
      .catch(() => alert("❌ Server error"));
  } else {
    alert("❌ Galat code!");
  }
});

// Set User Code
myCodeEl.innerText = "SPIN@" + userId.replace("user_", "");

// Game Categories
const categories = {
  "Math": { color: "#ff4081" },
  "Desi Paheliyan": { color: "#d32f2f" },
  "Earning Tips": { color: "#388e3c" },
  "Gaming Trivia": { color: "#1976d2" }
};

// Default Puzzles
const puzzles = {
  "Math": [
    { q: "5 + 3 × 2 = ?", options: ["11", "16", "10", "6"], a: "11" }
  ],
  "Desi Paheliyan": [
    { q: "गंजा आदमी बारिश में क्यों नहीं भीगता?", options: ["छाता", "गंजा है", "टोपी", "घर"], a: "गंजा है" }
  ],
  "Earning Tips": [
    { q: "YouTube se paisa kaise kamaye?", options: ["Views", "AdSense", "Donate", "Subs"], a: "AdSense" }
  ],
  "Gaming Trivia": [
    { q: "BGMI ka pura naam?", options: ["Battlegrounds Mobile India", "Battle Game", "Big Gun", "Beta"], a: "Battlegrounds Mobile India" }
  ]
};

// Spin Button
document.getElementById("spinBtn").addEventListener("click", () => {
  puzzleEl.style.display = "none";
  optionsEl.innerHTML = "";
  resultEl.innerText = "";
  timerEl.innerText = "";
  categoryEl.innerText = "";

  const wheel = document.getElementById("wheel");
  const angle = 1800 + Math.floor(Math.random() * 1800);
  wheel.style.transform = `rotate(${angle}deg)`;

  setTimeout(() => {
    const categoryList = Object.keys(puzzles);
    const randomCat = categoryList[Math.floor(Math.random() * categoryList.length)];
    const catData = categories[randomCat];

    document.body.style.background = `linear-gradient(135deg, ${catData.color}22, #121212)`;
    categoryEl.style.color = catData.color;
    categoryEl.innerText = `🎯 ${randomCat}`;

    const puzzle = puzzles[randomCat][Math.floor(Math.random() * puzzles[randomCat].length)];
    showPuzzle(puzzle);
  }, 4000);
});

// Show Puzzle
function showPuzzle(puzzle) {
  puzzleEl.innerText = puzzle.q;
  puzzleEl.style.display = "block";
  optionsEl.innerHTML = "";

  puzzle.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.addEventListener("click", () => checkAnswer(opt, puzzle.a));
    optionsEl.appendChild(btn);
  });

  let time = 10;
  timerEl.innerText = `⏰ ${time}s`;
  const interval = setInterval(() => {
    time--;
    timerEl.innerText = `⏰ ${time}s`;
    if (time <= 0) {
      clearInterval(interval);
      resultEl.innerHTML = `<span style="color:red">⏱️ Time Up! Answer: <b>${puzzle.a}</b></span>`;
      setTimeout(hideAll, 2000);
    }
  }, 1000);
}

// Check Answer
function checkAnswer(selected, correct) {
  timerEl.innerText = "";
  if (selected.toLowerCase() === correct.toLowerCase()) {
    coins += 10;
    saveCoins();
    resultEl.innerHTML = `<span style="color:#00ffcc">🎉 Sahi Jawab! +10 Coins</span>`;
  } else {
    resultEl.innerHTML = `<span style="color:red">❌ Galat! Sahi jawab: <b>${correct}</b></span>`;
  }
  setTimeout(hideAll, 2000);
}

// Hide All
function hideAll() {
  puzzleEl.style.display = "none";
  optionsEl.innerHTML = "";
  resultEl.innerText = "";
  timerEl.innerText = "";
}

// Load on start
loadCoins();

// Auto sync every 30 seconds
setInterval(loadCoins, 30000);