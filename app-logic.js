function createLocalReply(type = "explain", input = "") {
  const topic = input.trim() || "your topic";
  if (type === "summarize") {
    return `Summary for "${topic}":\n- Main idea: focus on the core point.\n- Key details: list the most important facts.\n- Takeaway: remember the big conclusion.`;
  }

  if (type === "plan") {
    return `Study plan for "${topic}":\n1. 25 min review\n2. 10 min notes\n3. 15 min practice questions\n4. 10 min recap`;
  }

  return `A simple explanation of "${topic}":\n- Start with the main idea.\n- Break the topic into small parts.\n- Connect each part with a real-life example.`;
}

function isValidLogin(username, password) {
  return Boolean(username && username.trim() && password && password.trim());
}

function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem("studyBuddyNotes") || "[]");
  } catch (error) {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem("studyBuddyNotes", JSON.stringify(notes));
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    createLocalReply,
    isValidLogin,
    loadNotes,
    saveNotes
  };
}

if (typeof window !== "undefined") {
  window.createLocalReply = createLocalReply;
  window.isValidLogin = isValidLogin;
  window.loadNotes = loadNotes;
  window.saveNotes = saveNotes;
}
