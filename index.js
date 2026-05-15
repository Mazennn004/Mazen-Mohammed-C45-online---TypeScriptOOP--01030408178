"use strict";
class User {
    id;
    name;
    email;
    age;
    phone;
    noteBooks;
    constructor(id, name, email, age, phone, noteBooks) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.age = age;
        this.phone = phone;
        this.noteBooks = noteBooks;
    }
    displayInfo() {
        return {
            name: this.name,
            id: this.id,
            email: this.email,
            age: this.age,
            phone: this.phone,
            noteBooks: this.noteBooks
        };
    }
}
class Admin extends User {
    constructor(id, name, email, age, phone, noteBooks) {
        super(id, name, email, age, phone, noteBooks);
    }
}
class Note {
    id;
    title;
    content;
    userId;
    author;
    constructor(id, title, content, userId, author) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
        this.author = author;
        this.id = id;
        this.content = content;
        this.title = title;
        this.userId = userId;
        this.author = author;
    }
    preview() {
        return { content: this.content };
    }
}
class NoteBook {
    notes;
    constructor(notes) {
        this.notes = notes;
    }
    addNote(note) {
        this.notes.push(note);
        return this.notes;
    }
    removeLastNote() {
        this.notes.pop();
    }
}
class UserStorage {
    items = [];
    add(item) {
        this.items.push(item);
    }
    getAll() {
        return this.items;
    }
    remove(index) {
        this.items.splice(index, 1);
    }
}
const user1 = new User(1, "mazen", "mazen@email.com", 16, "01023434443434", []);
const user1Info = user1.displayInfo();
console.log(user1Info);
const note1 = new Note(102, "test note", "hi from mazen", 1, user1);
const note2 = new Note(103, "test2 note", "test from mazen", 1, user1);
console.log(note1.preview());
const noteBook1 = new NoteBook([note1, note2]);
note;
noteBook1.addNote(new Note(104, "test2 note", "test from mazen", 1, user1));
const store = new UserStorage();
store.add(noteBook1);
store.add(note1);
store.add(user1);
console.log("Storage", store.getAll());
