const myLibrary = [];

class Book {
    constructor(title, author, status, note = "") {
        this.title = title;
        this.author = author;
        this.status = status;
        this.note = note;
        this.id = crypto.randomUUID();
    }
}


function addBookToLibrary(title, author, status, note) {
    const newBook = new Book(title, author, status, note);
    myLibrary.push(newBook);
    console.log("here");

}

function displayLibrary() {
    myLibrary.forEach((book) => {
        let entry = document.createElement("div");
        const parent = document.getElementById("container");
        entry.className = "book";
        let title = document.createElement("div");
        title.className = "title";
        title.textContent = book.title;
        let author = document.createElement("div");
        author.className = "author";
        author.textContent = "By: " + book.author;
        let status = document.createElement("div");
        status.className = "status";
        status.textContent = book.status;
        let note = document.createElement("div");
        note.className = "note";
        note.textContent = book.note;
        entry.id = book.id;
        entry.appendChild(title);
        entry.appendChild(author);
        entry.appendChild(status);
        entry.appendChild(note);
        deleteButton = createDeleteButton(book.id);
        entry.appendChild(deleteButton);
        parent.appendChild(entry);
    }
    );
}

function createDeleteButton(id) {
    deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete"
    deleteButton.addEventListener('click', () => console.log("clicked AHHH"));
    deleteButton.addEventListener("click", () => {
        myLibrary.splice(myLibrary.findIndex((book) => book.id == id, 1));
        (document.getElementById(id)).remove();
    })
    return deleteButton;
}

function handleDelete(id) {
    let index = myLibrary.findIndex((book) => book.id == id);
    myLibrary.splice(index, 1);
}

function addNewBook() {
    const form = document.createElement("form");
    form.className = "add-book";
    form.method = "get";

    const titleDiv = document.createElement("div");
    titleDiv.className = "new-book-form";
    const titleLabel = document.createElement("label");
    titleLabel.textContent = "Title: ";
    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.id = "name";
    titleInput.required = true;
    titleInput.addEventListener("invalid", (event) => {
        titleInput.setCustomValidity("Enter book title!");
    });
    titleInput.addEventListener("input", (event) => {
        titleInput.setCustomValidity("");
    });
    titleDiv.appendChild(titleLabel);
    titleDiv.appendChild(titleInput);


    const authorDiv = document.createElement("div");
    authorDiv.className = "new-book-form";
    const authorLabel = document.createElement("label");
    authorLabel.textContent = "Author: ";
    const authorInput = document.createElement("input");
    authorInput.type = "text";
    authorInput.required = true;
    authorInput.addEventListener("invalid", (event) => {
        authorInput.setCustomValidity("Enter author name!");
    });
    authorInput.addEventListener("input", (event) => {
        authorInput.setCustomValidity("");
    });
    authorDiv.appendChild(authorLabel);
    authorDiv.appendChild(authorInput);

    const notesDiv = document.createElement("div");
    notesDiv.className = "new-book-form";
    const notesLabel = document.createElement("label");
    notesLabel.textContent = "Notes: ";
    const notesInput = document.createElement("input");
    notesInput.type = "text";
    notesInput.id = "notes";
    notesDiv.appendChild(notesLabel);
    notesDiv.appendChild(notesInput);

    const readCheckboxDiv = document.createElement("div");
    readCheckboxDiv.className = "new-book-form";
    const readCheckboxLabel = document.createElement("span");
    readCheckboxLabel.textContent = "Read?";
    const readCheckbox = document.createElement("input");
    readCheckbox.type = "checkbox";
    readCheckbox.id = "read-checkbox";
    readCheckbox.value = "Read?"
    readCheckboxDiv.appendChild(readCheckboxLabel);
    readCheckboxDiv.appendChild(readCheckbox);

    const submitDiv = document.createElement("div");
    submitDiv.className = "new-book-form";
    const submitBtn = document.createElement("input");
    submitBtn.type = "submit";
    submitBtn.id = "submit-button";
    submitBtn.value = "Add";
    submitDiv.appendChild(submitBtn);

    form.appendChild(titleDiv);
    form.appendChild(authorDiv);
    form.appendChild(notesDiv);
    form.appendChild(readCheckboxDiv);
    form.appendChild(submitDiv);

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const status = readCheckbox.checked ? "read" : "unread";
        addBookToLibrary(titleInput.value, authorInput.value, status, notesInput.value);
        displayLibrary();
        form.reset();
    });

    return form;
}

const addBookBtn = document.getElementById("addBookBtn");
addBookBtn.addEventListener("click", () => {
    const form = addNewBook();
    const parent = document.getElementById("container");
    parent.insertBefore(form, parent.firstChild);
})

addBookToLibrary("book1", "bob aaa", "read", "lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum asdkfasgfkashjdgfkjahgfkdgf");
addBookToLibrary("book2", "bob sdfhafh", "read");
addBookToLibrary("book3", "bob adbfhbdfhfb", "unread");
addBookToLibrary("a", "bob aaa", "read");
addBookToLibrary("b", "bob sdfhafh", "read");
addBookToLibrary("c", "bob adbfhbdfhfb", "unread");
addBookToLibrary("123", "bob aaa", "read");
addBookToLibrary("234", "bob sdfhafh", "read");
addBookToLibrary("345", "bob adbfhbdfhfb", "unread");
addBookToLibrary("ahah", "bob aaa", "read");
addBookToLibrary("abab", "bob sdfhafh", "read");
addBookToLibrary("anan", "bob adbfhbdfhfb", "unread");
displayLibrary();