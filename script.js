let books = JSON.parse(localStorage.getItem("books")) || [];

function displayBooks() {
  let list = document.getElementById("bookList");
  list.innerHTML = "";

  books.forEach((book, index) => {
    let row = `
      <tr>
        <td>${book.name}</td>
        <td>${book.status}</td>
        <td>
          <button onclick="issueBook(${index})">Issue</button>
          <button onclick="returnBook(${index})">Return</button>
          <button onclick="deleteBook(${index})">Delete</button>
        </td>
      </tr>
    `;
    list.innerHTML += row;
  });
}

function addBook() {
  let name = document.getElementById("bookName").value;

  if (name === "") {
    alert("Enter Book Name");
    return;
  }

  books.push({ name: name, status: "Available" });
  localStorage.setItem("books", JSON.stringify(books));

  document.getElementById("bookName").value = "";
  displayBooks();
}

function issueBook(index) {
  books[index].status = "Issued";
  localStorage.setItem("books", JSON.stringify(books));
  displayBooks();
}

function returnBook(index) {
  books[index].status = "Available";
  localStorage.setItem("books", JSON.stringify(books));
  displayBooks();
}

function deleteBook(index) {
  books.splice(index, 1);
  localStorage.setItem("books", JSON.stringify(books));
  displayBooks();
}

function searchBook() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let rows = document.querySelectorAll("#bookList tr");

  rows.forEach(row => {
    let text = row.innerText.toLowerCase();
    row.style.display = text.includes(input) ? "" : "none";
  });
}

displayBooks();
