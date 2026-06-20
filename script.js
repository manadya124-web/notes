let notes = [];
let editIndex = -1;

// Load notes on page start
window.onload = function () {
  let storedNotes = localStorage.getItem("notes");
  if (storedNotes) {
    notes = JSON.parse(storedNotes);
  }
  displayNotes();
};

// Add or update note
function addNote() {
  let input = document.getElementById("noteInput");
  let text = input.value.trim();

  if (text === "") return;

  if (editIndex === -1) {
    notes.push({
      text: text,
      time: new Date().toLocaleString()
    });
  } else {
    notes[editIndex].text = text;
    notes[editIndex].time = new Date().toLocaleString();
    editIndex = -1;
  }

  input.value = "";

  saveNotes();
  displayNotes();
}

// Delete note
function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  displayNotes();
}

// Edit note
function editNote(index) {
  document.getElementById("noteInput").value = notes[index].text;
  editIndex = index;
}

// Save to localStorage
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Display notes
function displayNotes() {
  let list = document.getElementById("notesList");
  let search = document.getElementById("searchInput").value.toLowerCase();

  list.innerHTML = "";

  notes.forEach((note, index) => {
    if (!note.text.toLowerCase().includes(search)) return;

    let li = document.createElement("li");
    li.className = "bg-gray-700 p-3 rounded flex justify-between items-center";

    let text = document.createElement("div");
    text.innerHTML = `
      <div>${note.text}</div>
      <small class="text-gray-400 text-xs">${note.time}</small>
    `;

    let btns = document.createElement("div");

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "bg-yellow-500 px-2 py-1 rounded mr-2 hover:bg-yellow-600";
    editBtn.onclick = () => editNote(index);

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "bg-red-500 px-2 py-1 rounded hover:bg-red-600";
    deleteBtn.onclick = () => deleteNote(index);

    btns.appendChild(editBtn);
    btns.appendChild(deleteBtn);

    li.appendChild(text);
    li.appendChild(btns);

    list.appendChild(li);
  });
}