// admin.js — Final Firebase Config

const firebaseConfig = {
  apiKey: "AIzaSyDbjX6rhMVq2zuFtybW-7X-3vvrnSkEG2c",
  authDomain: "aj-ka-c9993.firebaseapp.com",
  databaseURL: "https://aj-ka-c9993-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aj-ka-c9993",
  storageBucket: "aj-ka-c9993.appspot.com",
  messagingSenderId: "581999112212",
  appId: "1:581999112212:web:225484ec7dfece7c25f701"
};

// Initialize Firebase
try {
  firebase.initializeApp(firebaseConfig);
} catch (e) {}
const database = firebase.database();

// Save Puzzle
document.getElementById("saveBtn").addEventListener("click", () => {
  const category = document.getElementById("category").value;
  const question = document.getElementById("question").value;
  const option1 = document.getElementById("option1").value;
  const option2 = document.getElementById("option2").value;
  const option3 = document.getElementById("option3").value;
  const option4 = document.getElementById("option4").value;
  const answer = document.getElementById("answer").value;

  if (!question || !answer) {
    document.getElementById("status").innerHTML = "❌ Sabhi fields bharna hai!";
    return;
  }

  const puzzle = {
    q: question,
    options: [option1, option2, option3, option4],
    a: answer
  };

  database.ref("puzzles/" + category).push(puzzle)
    .then(() => {
      document.getElementById("status").innerHTML = "✅ Puzzle added to " + category;
    })
    .catch(err => {
      document.getElementById("status").innerHTML = "❌ Error: " + err.message;
    });
});