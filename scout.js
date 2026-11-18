//Практическая работа1
//1.6. «Разведчик» 
//Все функции только читают страницу и ничего не изменяют.

//Возвращает массив всех строк книг.
function getBookRows() {
    return Array.from(document.querySelectorAll("tr.book"));
}

//Ищет строку книги по data-id.
function getRowByBookId(id) {
    return getBookRows().find(row => row.dataset.id == id) || null;
}

//Возвращает названия доступных книг.
function getAvailableTitles() {
    return getBookRows()
        .filter(row =>
            row.classList.contains("available") ||
            row.dataset.status === "available"
        )
        .map(row => row.cells[0].textContent.trim());
}

//Ищет книги по автору без учёта регистра.
function findByAuthor(text) {
    const searchText = text.toLowerCase();

    return getBookRows()
        .filter(row => row.cells[1].textContent.toLowerCase().includes(searchText))
        .map(row => row.cells[0].textContent.trim());
}

//Возвращает строку, в которой находится кнопка.
function getRowFromButton(btn) {
    return btn.closest("tr.book");
}

// Возвращает массив объектов с информацией о книгах.
function readBooks() {
    return getBookRows().map(row => ({
        id: row.dataset.id,
        title: row.cells[0].textContent.trim(),
        author: row.cells[1].textContent.trim(),
        year: Number(row.cells[2].textContent.trim()),
        genre: row.dataset.genre,
        available: row.classList.contains("available") ||
                   row.dataset.status === "available"
    }));
}

// Уровень B. Возвращает массив чисел из data-book-id списка #my-list.
function getMyBookIds() {
    const list = document.getElementById("my-list");

    if (!list) {
        return [];
    }

    return Array.from(list.querySelectorAll("[data-book-id]"))
        .map(item => Number(item.dataset.bookId));
}
