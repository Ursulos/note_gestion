const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

addBtn.addEventListener("click", () => {
  if(noteInput.value.trim() === "") return;

  notes.push(noteInput.value);
  saveNotes();

  noteInput.value = "";
});

function saveNotes(){
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}

function displayNotes(){

  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {

    const noteDiv = document.createElement("div");
    noteDiv.classList.add("note");

    noteDiv.innerHTML = `
      <p>${note}</p>

      <div class="actions">
        <button class="edit" onclick="editNote(${index})">Modifier</button>
        <button class="delete" onclick="deleteNote(${index})">Supprimer</button>
      </div>
    `;

    notesContainer.appendChild(noteDiv);
  });
}

function deleteNote(index){
  notes.splice(index,1);
  saveNotes();
}

function editNote(index){
  const newNote = prompt("Modifier la note :", notes[index]);

  if(newNote !== null){
    notes[index] = newNote;
    saveNotes();
  }
}