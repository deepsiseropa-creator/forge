async function askAI(type = "explain") {

  const input = document.getElementById("aiQuestion").value.trim();
  const box = document.getElementById("aiResponse");

  if (!input) {
    box.innerHTML = "⚠️ Please enter a topic or notes.";
    return;
  }

  box.innerHTML = "🤖 Thinking...";

  try {

    const API_URL = "https://YOUR-RENDER-BACKEND.onrender.com";

    const res = await fetch(`${API_URL}/api/ai`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        type,
        input
      })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "AI request failed");
    }

    box.innerHTML = `
      <h3>🤖 AI Result</h3>
      <p>${data.result}</p>
    `;

  } catch (error) {

    console.error(error);

    box.innerHTML = `
      <p style="color:red;">
        ❌ AI not working.<br>
        Check backend deployment on Render.
      </p>
    `;
  }
}