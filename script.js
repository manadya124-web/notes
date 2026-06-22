let notes = [];
let editIndex = -1;
let darkMode = true;


window.onload = function () {
  let storedNotes = localStorage.getItem("notes");
  let theme = localStorage.getItem("theme");

  if (storedNotes) notes = JSON.parse(storedNotes);
  if (theme === "light") toggleTheme();

  displayNotes();
};


function addNote() {
  let input = document.getElementById("noteInput");
  let text = input.value.trim();

  if (text === "") return;

  if (editIndex === -1) {
    notes.push({
      text: text,
      time: new Date().toLocaleString(),
      pinned: false
    });
  } else {
    notes[editIndex].text = text;
    notes[editIndex].time = new Date().toLocaleString();
    editIndex = -1;
  }

  input.value = "";
  updateButton();
  saveNotes();
  displayNotes();
}


function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  displayNotes();
}


function editNote(index) {
  document.getElementById("noteInput").value = notes[index].text;
  editIndex = index;
  updateButton();
}


function updateButton() {
  let btn = document.getElementById("addBtn");
  btn.textContent = editIndex === -1 ? "Add" : "Update";
}


function togglePin(index) {
  notes[index].pinned = !notes[index].pinned;
  saveNotes();
  displayNotes();
}


function clearAll() {
  if (confirm("Delete all notes?")) {
    notes = [];
    saveNotes();
    displayNotes();
  }
}


function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}


function toggleTheme() {
  let body = document.getElementById("body");

  if (darkMode) {
    body.classList.remove("bg-gradient-to-br", "from-[#0f172a]", "via-[#1e1b4b]", "to-[#312e81]", "text-white");
    body.classList.add("bg-white", "text-black");
    localStorage.setItem("theme", "light");
  } else {
    body.classList.remove("bg-white", "text-black");
    body.classList.add("bg-gradient-to-br", "from-[#0f172a]", "via-[#1e1b4b]", "to-[#312e81]", "text-white");
    localStorage.setItem("theme", "dark");
  }

  darkMode = !darkMode;
}


document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("noteInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") addNote();
  });
});


function displayNotes() {
  let list = document.getElementById("notesList");
  let search = document.getElementById("searchInput").value.toLowerCase();

  list.innerHTML = "";

  if (notes.length === 0) {
    list.innerHTML = "<p class='text-gray-300'>No notes yet</p>";
    return;
  }

  let sorted = [...notes].sort((a, b) => b.pinned - a.pinned);

  sorted.forEach((note, index) => {
    if (!note.text.toLowerCase().includes(search)) return;

    let li = document.createElement("li");
    li.className = "p-3 rounded-lg flex justify-between items-center bg-white/10 border border-white/20";

    let text = document.createElement("div");
    text.innerHTML = `
      <div>${note.text}</div>
      <small class="text-gray-300 text-xs">${note.time}</small>
    `;

    let btns = document.createElement("div");

    let pinBtn = document.createElement("button");
    pinBtn.textContent = note.pinned ? "Unpin" : "Pin";
    pinBtn.className = "bg-green-500 px-2 py-1 rounded mr-2";
    pinBtn.onclick = () => togglePin(index);

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "bg-yellow-500 px-2 py-1 rounded mr-2";
    editBtn.onclick = () => editNote(index);

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "bg-red-500 px-2 py-1 rounded";
    deleteBtn.onclick = () => deleteNote(index);

    btns.appendChild(pinBtn);
    btns.appendChild(editBtn);
    btns.appendChild(deleteBtn);

    li.appendChild(text);
    li.appendChild(btns);

    list.appendChild(li);
  });
}
