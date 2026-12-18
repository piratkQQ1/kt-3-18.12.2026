// Класс Book — обычная книга
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }

    // Возвращает название книги и автора
    getInfo() {
        return `${this.title} — ${this.author}`;
    }

    // Изменяет название книги
    changeTitle(newTitle) {
        this.title = newTitle;
    }
}

// Класс EBook наследуется от Book
class EBook extends Book {
    constructor(title, author, format) {
        super(title, author);
        this.format = format;
    }

    // Возвращает название книги с расширением файла
    getFileName() {
        return `${this.title}.${this.format.replace(/^\./, '')}`;
    }
}

// Экспортируем классы для использования в тестах
module.exports = { Book, EBook };