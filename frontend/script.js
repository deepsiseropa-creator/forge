// =========================
// LOGIN
// =========================

function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        alert("Please enter username and password.");
        return;
    }

    // Simple demo login
    localStorage.setItem("studybuddyUser", username);

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");

    loadNotes();
}

function logout() {
    localStorage.removeItem("studybuddyUser");

    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("app").classList.add("hidden");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// Auto-login if already logged in
window.onload = function () {
    if (localStorage.getItem("studybuddyUser")) {
        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("app").classList.remove("hidden");
        loadNotes();
    }
};

// =========================
// NOTES CRUD
// =========================

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {

    const noteList = document.getElementById("noteList");
    const noteCount = document.getElementById("noteCount");

    noteList.innerHTML = "";

    noteCount.innerText = notes.length;

    if (notes.length === 0) {
        noteList.innerHTML = "<p>No notes yet.</p>";
        return;
    }

    notes.forEach((note, index) => {

        noteList.innerHTML += `
            <div class="note">
                <h3>${note.title}</h3>
                <p>${note.text}</p>

                <br>

                <button onclick="editNote(${index})">
                    Edit
                </button>

                <button onclick="deleteNote(${index})">
                    Delete
                </button>
            </div>
        `;
    });
}

function addNote() {

    const title = document.getElementById("noteTitle").value.trim();
    const text = document.getElementById("noteText").value.trim();

    if (title === "" || text === "") {
        alert("Please enter title and note.");
        return;
    }

    notes.push({
        title,
        text
    });

    saveNotes();
    loadNotes();

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteText").value = "";
}

function deleteNote(index) {

    notes.splice(index, 1);

    saveNotes();

    loadNotes();
}

function editNote(index) {

    const note = notes[index];

    document.getElementById("noteTitle").value = note.title;
    document.getElementById("noteText").value = note.text;

    notes.splice(index, 1);

    saveNotes();

    loadNotes();
}

// =========================
// AI
// =========================

async function askAI(type = "explain") {

    const input = document.getElementById("aiQuestion").value.trim();
    const box = document.getElementById("aiResponse");

    if (input === "") {
        box.innerHTML = "⚠️ Please enter a topic or notes.";
        return;
    }

    box.innerHTML = "🤖 Thinking...";

    try {

        const res = await fetch("http://localhost:3000/api/ai", {
        // For Render deployment, replace the line above with:
        // fetch("https://YOUR-RENDER-URL.onrender.com/api/ai", {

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
                ❌ AI is not responding.<br>
                Check that your backend server is running.
            </p>
        `;
    }
}