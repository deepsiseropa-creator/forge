function login() {
  const username = document.getElementById("username")?.value || "";
  const password = document.getElementById("password")?.value || "";

  if (!window.isValidLogin(username, password)) {
    alert("Please enter both username and password.");
    return;
  }

  document.getElementById("loginPage")?.classList.add("hidden");
  document.getElementById("app")?.classList.remove("hidden");
  renderNotes();
}

function logout() {
  document.getElementById("loginPage")?.classList.remove("hidden");
  document.getElementById("app")?.classList.add("hidden");
}

function renderNotes() {
  const notes = window.loadNotes();
  const noteList = document.getElementById("noteList");
  const noteCount = document.getElementById("noteCount");

  if (!noteList) return;

  noteList.innerHTML = "";

  if (notes.length === 0) {
    noteList.innerHTML = "<p>No notes yet. Add one to get started.</p>";
  } else {
    notes.forEach((note, index) => {
      const item = document.createElement("div");
      item.className = "note";
      item.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.text}</p>
        <button onclick="deleteNote(${index})">Delete</button>
      `;
      noteList.appendChild(item);
    });
  }

  if (noteCount) {
    noteCount.textContent = notes.length;
  }
}

function addNote() {
  const titleInput = document.getElementById("noteTitle");
  const textInput = document.getElementById("noteText");

  if (!titleInput || !textInput) return;

  const title = titleInput.value.trim();
  const text = textInput.value.trim();

  if (!title || !text) {
    alert("Please fill in both title and note text.");
    return;
  }

  const notes = window.loadNotes();
  notes.push({ title, text });
  window.saveNotes(notes);

  titleInput.value = "";
  textInput.value = "";
  renderNotes();
}

function deleteNote(index) {
  const notes = window.loadNotes();
  notes.splice(index, 1);
  window.saveNotes(notes);
  renderNotes();
}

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
      body: JSON.stringify({ type, input })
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
    const fallback = window.createLocalReply(type, input);
    box.innerHTML = `
      <h3>🤖 AI Result</h3>
      <p>${fallback.replace(/\n/g, "<br>")}</p>
    `;
  }
}

window.addEventListener("DOMContentLoaded", () => {
  renderNotes();
});