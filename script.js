const myLibrary = [];

// Book constructor
function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Toggle read status
Book.prototype.toggleRead = function() {
  this.read = !this.read;
}

// Add book to library array
function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  displayBooks();
}

// Display all books in the DOM
function displayBooks() {
  const container = document.getElementById('books-container');
  container.innerHTML = '';

  myLibrary.forEach(book => {
    const card = createBookCard(book);
    container.appendChild(card);
  });
}

// Create a single book card element
function createBookCard(book) {
  const card = document.createElement('div');
  card.classList.add('book-card');
  card.dataset.bookId = book.id;

  const title = document.createElement('h3');
  title.textContent = book.title;

  const author = document.createElement('p');
  author.classList.add('author');
  author.textContent = `by ${book.author}`;

  const pages = document.createElement('p');
  pages.classList.add('pages');
  pages.textContent = `${book.pages} pages`;

  const readStatus = document.createElement('p');
  readStatus.classList.add('read-status');
  readStatus.textContent = book.read ? 'Read' : 'Not read yet';
  readStatus.classList.add(book.read ? 'read' : 'not-read');

  const actions = document.createElement('div');
  actions.classList.add('card-actions');

  const toggleBtn = document.createElement('button');
  toggleBtn.classList.add('btn-toggle');
  toggleBtn.textContent = book.read ? 'Mark as Unread' : 'Mark as Read';
  toggleBtn.addEventListener('click', () => toggleBookRead(book.id));

  const removeBtn = document.createElement('button');
  removeBtn.classList.add('btn-remove');
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', () => removeBook(book.id));

  actions.appendChild(toggleBtn);
  actions.appendChild(removeBtn);

  card.appendChild(title);
  card.appendChild(author);
  card.appendChild(pages);
  card.appendChild(readStatus);
  card.appendChild(actions);

  return card;
}

// Remove book from library
function removeBook(id) {
  const index = myLibrary.findIndex(book => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    displayBooks();
  }
}

// Toggle read status of a book
function toggleBookRead(id) {
  const book = myLibrary.find(book => book.id === id);
  if (book) {
    book.toggleRead();
    displayBooks();
  }
}

// Modal controls
const modal = document.getElementById('book-modal');
const newBookBtn = document.getElementById('new-book-btn');
const closeModalBtn = document.getElementById('close-modal');
const cancelBtn = document.getElementById('cancel-btn');
const bookForm = document.getElementById('book-form');

// Open modal
newBookBtn.addEventListener('click', () => {
  modal.showModal();
});

// Close modal
closeModalBtn.addEventListener('click', () => {
  modal.close();
  bookForm.reset();
});

cancelBtn.addEventListener('click', () => {
  modal.close();
  bookForm.reset();
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.close();
    bookForm.reset();
  }
});

// Handle form submission
bookForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = parseInt(document.getElementById('pages').value);
  const read = document.getElementById('read').checked;

  addBookToLibrary(title, author, pages, read);

  modal.close();
  bookForm.reset();
});

// Sample books
addBookToLibrary('The Hobbit', 'J.R.R. Tolkien', 295, true);
addBookToLibrary('1984', 'George Orwell', 328, false);
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 281, true);
