window.onload = () => {
  const coins = localStorage.getItem('coins') || 0;
  document.getElementById("coins").innerText = coins;
};

document.getElementById("withdrawBtn").addEventListener("click", () => {
  const amount = parseInt(document.getElementById("amount").value);
  const id = document.getElementById("id").value.trim();
  const totalCoins = parseInt(localStorage.getItem('coins') || 0);
  const msgEl = document.getElementById("msg");

  if (!id) return msgEl.innerHTML = "<span style='color:red'>❌ ID daalo!</span>";
  if (amount < 500) return msgEl.innerHTML = "<span style='color:red'>❌ Min 500 coins!</span>";
  if (amount > totalCoins) return msgEl.innerHTML = "<span style='color:red'>❌ Itne coins nahi!</span>";

  msgEl.innerHTML = `<span style='color:green'>✅ ₹${amount/10} to ${id}!</span>`;
  const newCoins = totalCoins - amount;
  localStorage.setItem('coins', newCoins);
  document.getElementById("coins").innerText = newCoins;

  document.getElementById("amount").value = "";
  document.getElementById("id").value = "";
});