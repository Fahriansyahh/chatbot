async function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  const userMessage = input.value.trim();
  if (!userMessage) return;

  chatBox.innerHTML += `<div><strong>Kamu:</strong> ${userMessage}</div>`;
  input.value = "";

 const res = await fetch("/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message: userMessage })
});

console.log(res)

if (!res.ok) {
  chatBox.innerHTML += `<div><strong>Bot:</strong> Gagal mengambil respons.</div>`;
  return;
}

const data = await res.json();
chatBox.innerHTML += `<div><strong>Bot:</strong> ${data.reply}</div>`;
}
