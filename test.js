const modal = document.getElementById("modal");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const note = document.getElementById("note");
const saveBtn = document.getElementById("save");
const notesList = document.getElementById("notesList");
const modalTitle = document.getElementById("modalTitle");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editingId = null;

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
    notesList.innerHTML = "";

    if (notes.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty-state";
        empty.textContent = 'No notes yet. Click "Add note" to create one.';
        notesList.appendChild(empty);
        return;
    }

    notes.forEach(n => {
        const li = document.createElement("li");
        li.className = "note-item";

        const preview = document.createElement("span");
        preview.className = "note-preview";
        preview.textContent = n.text.split("\n")[0].slice(0, 40) || "(empty note)";
        preview.addEventListener("click", () => openNote(n.id));

        const deleteBtn = document.createElement("span");
        deleteBtn.className = "note-delete";
        deleteBtn.textContent = "✕";
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            deleteNote(n.id);
        });

        li.appendChild(preview);
        li.appendChild(deleteBtn);
        notesList.appendChild(li);
    });
}

function openModal() {
    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
    editingId = null;
    note.value = "";
}

function openNewNote() {
    editingId = null;
    note.value = "";
    modalTitle.textContent = "New Note";
    openModal();
}

function openNote(id) {
    const target = notes.find(n => n.id === id);
    if (!target) return;
    editingId = id;
    note.value = target.text;
    modalTitle.textContent = "Edit Note";
    openModal();
}

function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
    saveNotes();
    renderNotes();
}

openBtn.addEventListener("click", openNewNote);
closeBtn.addEventListener("click", closeModal);

saveBtn.addEventListener("click", () => {
    const text = note.value.trim();

    if (!text) {
        closeModal();
        return;
    }

    if (editingId) {
        const target = notes.find(n => n.id === editingId);
        if (target) target.text = text;
    } else {
        notes.push({ id: Date.now().toString(), text });
    }

    saveNotes();
    renderNotes();
    closeModal();
});

renderNotes();