const { test } = require('node:test');
const assert = require('node:assert');

const { Book, EBook } = require('./script.js');

// Тесты класса Book

test('Создание книги', () => {
    const book = new Book('Война и мир', 'Лев Толстой');

    assert.strictEqual(book.title, 'Война и мир');
    assert.strictEqual(book.author, 'Лев Толстой');
});

test('Метод getInfo возвращает информацию о книге', () => {
    const book = new Book('Преступление и наказание', 'Фёдор Достоевский');

    assert.strictEqual(
        book.getInfo(),
        'Преступление и наказание — Фёдор Достоевский'
    );
});

test('Метод changeTitle изменяет название книги', () => {
    const book = new Book('Старое название', 'Автор');

    book.changeTitle('Новое название');

    assert.strictEqual(book.title, 'Новое название');
});

// Тесты класса EBook

test('Создание электронной книги', () => {
    const ebook = new EBook('Мастер и Маргарита', 'Михаил Булгаков', 'pdf');

    assert.strictEqual(ebook.title, 'Мастер и Маргарита');
    assert.strictEqual(ebook.author, 'Михаил Булгаков');
    assert.strictEqual(ebook.format, 'pdf');
});

test('EBook наследуется от Book', () => {
    const ebook = new EBook('Книга', 'Автор', 'epub');

    assert.ok(ebook instanceof Book);
});

test('Метод getFileName возвращает название с форматом', () => {
    const ebook = new EBook('Мастер и Маргарита', 'Михаил Булгаков', 'pdf');

    assert.strictEqual(
        ebook.getFileName(),
        'Мастер и Маргарита.pdf'
    );
});

test('Метод getFileName корректно обрабатывает точку в формате', () => {
    const ebook = new EBook('Книга', 'Автор', '.pdf');

    assert.strictEqual(ebook.getFileName(), 'Книга.pdf');
});