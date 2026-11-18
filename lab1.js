//Практическая работа1
//Раздел 1. BOM, DOM, навигация и поиск
//1.1. Паспорт страницы (BOM)
//Выводим информацию о странице и браузере.
console.log("Адрес страницы:", location.href);
console.log("Имя файла:", location.pathname.split("/").pop());
console.log("Язык браузера:", navigator.language);
console.log("Ширина окна:", window.innerWidth);
console.log("Высота окна:", window.innerHeight);
console.log("Есть интернет:", navigator.onLine);
//Спрашиваем имя пользователя.
let userName = "Аноним";
try {
    const answer = window.prompt("Введите ваше имя:");
    if (answer !== null && answer !== "") {
        userName = answer;
    }
} catch (error) {
    console.log("Ввод имени недоступен в этом браузере");
}
console.log("Пользователь:", userName);
console.log("Пользователь:", userName === null ? "Аноним" : userName);

//Через 3 секундыпереходим к разделу #my,
//  ещё через 3 секунды — к разделу #catalog.
setTimeout(() => {
    location.hash = "my";

    setTimeout(() => {
        location.hash = "catalog";
    }, 3000);
}, 3000);

//УровеньB.Секундомер.
let seconds = 0;

const timerId = setInterval(() => {
    seconds++;
    console.log("Вы на странице " + seconds + " с");

    if (seconds === 10) {
        clearInterval(timerId);
    }
}, 1000);


//1.2.Карта страницы (дерево)

//Сравниваем количество всех узлов и только элементов.
// childNodes учитывает текст и переносы строк, children — только элементы.
const nav = document.querySelector("nav");
console.log("nav childNodes:", nav.childNodes.length);
console.log("nav children:", nav.children.length);
const myList = document.getElementById("my-list");
const mySection = document.getElementById("my");
const main = document.querySelector("main");
console.log("#my-list:", myList.childNodes.length, myList.children.length);
console.log("#my:", mySection.childNodes.length, mySection.children.length);
console.log("main:", main.childNodes.length, main.children.length);
//У певого и последнего узла списка смотрим тип.
console.log("Первый узел #my-list:", myList.firstChild.nodeType);
console.log("Последний узел #my-list:", myList.lastChild.nodeType);
//Уровень B. Считаем узлы разных типов во всём поддереве.
function countNodes(node) {
    const result = { 1: 0, 3: 0 };
    if (node.nodeType === 1 || node.nodeType === 3) {
        result[node.nodeType]++;
    }
    node.childNodes.forEach(child => {
        const childResult = countNodes(child);
        result[1] += childResult[1];
        result[3] += childResult[3];
    });

    return result;
}
console.log("Количество узлов в #my-list:", countNodes(myList));
//1.3. Навигация по таблице
//В этом задании таблицу получаем только один раз.
//querySelector и getElementsBy... здесь не используем.
const table = document.getElementById("books");
//Названия колонок.
const headers = Array.from(table.tHead.rows[0].cells)
    .map(cell => cell.textContent.trim());
console.log("Названия колонок:", headers);

//Автор третьей книги.
const rows = table.tBodies[0].rows;
console.log("Автор третьей книги:", rows[2].cells[1].textContent.trim());

// Выводим название и год каждой книги.
for (let i = 0; i < rows.length; i++) {
    console.log(
        rows[i].cells[0].textContent.trim() + " — " +
        rows[i].cells[2].textContent.trim()
    );
}
//Название последней книги через lastElementChild.
const lastRow = table.tBodies[0].lastElementChild;
console.log("Последняя книга:", lastRow.cells[0].textContent.trim());
//Обходим строки через nextElementSibling.
let currentRow = table.tBodies[0].firstElementChild;
while (currentRow) {
    console.log("data-id:", currentRow.dataset.id);
    currentRow = currentRow.nextElementSibling;
}
//Уровень B. Находим книгу с самым ранним годом.
let oldestBook = rows[0];
for (let i = 1; i < rows.length; i++) {
    if (Number(rows[i].cells[2].textContent) <
        Number(oldestBook.cells[2].textContent)) {
        oldestBook = rows[i];
    }
}
console.log(
    "Самая старая книга:",
    oldestBook.cells[0].textContent.trim() +
    " (" + oldestBook.cells[2].textContent.trim() + ")"
);

// 1.4. Поиск селекторами: десять запросов
// 1. Все названия книг.
const allTitles = Array.from(document.querySelectorAll("tr.book"))
    .map(row => row.cells[0].textContent.trim());
console.log("Все названия:", allTitles);
// 2. Количество доступных книг.
const availableBooks = document.querySelectorAll("tr.book.available, tr.book[data-status='available']");
console.log("Доступных книг:", availableBooks.length);

// 3. Названия выданных книг.
const issuedBooks = Array.from(
    document.querySelectorAll("tr.book.issued, tr.book[data-status='issued']")
).map(row => row.cells[0].textContent.trim());
console.log("Выданные книги:", issuedBooks);

// 4. Книги жанра «Фантастика».
const fantasyBooks = Array.from(
    document.querySelectorAll("tr.book[data-genre='Фантастика']")
).map(row => row.cells[0].textContent.trim());
console.log("Фантастика:", fantasyBooks);

// 5. Книги Булгакова. Здесь используем filter.
const bulgakovBooks = Array.from(document.querySelectorAll("tr.book"))
    .filter(row => row.cells[1].textContent.toLowerCase().includes("булгаков"))
    .map(row => row.cells[0].textContent.trim());
console.log("Книги Булгакова:", bulgakovBooks);

// 6. Последняя строка таблицы одним селектором.
console.log(
    "Последняя строка:",
    document.querySelector("#books tbody tr.book:last-child")
);

// 7. Чётные строки tbody.
console.log("Чётные строки:", document.querySelectorAll("#books tbody tr.book:nth-child(even)"));

// 8. Заголовки, по которым можно сортировать.
console.log("Сортируемые заголовки:", document.querySelectorAll("#books th[data-sort]"));

// 9. Ссылки, ведущие на якорь.
console.log("Ссылки-якоря:", document.querySelectorAll('a[href^="#"]'));

// 10. Обязательные поля формы добавления.
console.log("Обязательные поля:", document.querySelectorAll("#add-form [required]"));

// Уровень B. Функция поиска книг по жанру.
function titlesByGenre(genre) {
    return Array.from(document.querySelectorAll("tr.book"))
        .filter(row => row.dataset.genre === genre)
        .map(row => row.cells[0].textContent.trim());
}

// Вызываем функцию для всех жанров, которые есть в таблице.
const genres = [...new Set(
    Array.from(document.querySelectorAll("tr.book"))
        .map(row => row.dataset.genre)
)];
genres.forEach(genre => {
    console.log("Жанр " + genre + ":", titlesByGenre(genre));
});
//1.5. Очистка таблицы
// Способ 1. Удаляем каждую строку с классом book.
document.querySelectorAll("#books .book").forEach(row => row.remove());
console.log("После первого способа:", document.getElementsByClassName("book").length);
//Способ 2. Очищаем содержимое tbody.
//Для отдельной проверки этого способа можно обновить страницу (F5)
//и выполнить данный блок отдельно.
const booksTable = document.getElementById("books");
if (booksTable && booksTable.tBodies.length > 0) {
    booksTable.tBodies[0].innerHTML = "";
}
console.log("После второго способа:", document.getElementsByClassName("book").length);
