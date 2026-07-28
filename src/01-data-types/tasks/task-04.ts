/**
 *
 * The school library is building a digital catalog to help students search for books.
 * Every book must store its ISBN number, title, author's name, total number of pages,
 * book category, and whether the book is currently available for borrowing.
 *
 * Task:
 * 1. Define a proper type for the book information.
 * 2. Implement a type that you defined on 3 books data.
 *
 * display the book data using console.log.
 */

type book = {
  isbnNumber: string;
  bookTitle: string;
  author: string;
  pageTotal: number;
  category: string;
  availability: boolean;
};

const book1: book = {
  isbnNumber: `1234`,
  bookTitle: `mindset`,
  author: `dr. Carol`,
  pageTotal: 120,
  category: `Self-Development`,
  availability: true,
};

const book2: book = {
  isbnNumber: `5678`,
  bookTitle: `48 laws of power`,
  author: `Robert Greene`,
  pageTotal: 150,
  category: `Self-Help`,
  availability: true,
};

const book3: book = {
  isbnNumber: `4321`,
  bookTitle: `The Alchemist`,
  author: `Paulo Coelho`,
  pageTotal: 200,
  category: `Fiction`,
  availability: false,
};

console.log(`ISBN Number: ${book1.isbnNumber}`);
console.log(`Book Title: ${book1.bookTitle}`);
console.log(`Author: ${book1.author}`);
console.log(`Page Total: ${book1.pageTotal}`);
console.log(`Category: ${book1.category}`);
console.log(`Availability: ${book1.availability}`);

console.log(`ISBN Number: ${book2.isbnNumber}`);
console.log(`Book Title: ${book2.bookTitle}`);
console.log(`Author: ${book2.author}`);
console.log(`Page Total: ${book2.pageTotal}`);
console.log(`Category: ${book2.category}`);
console.log(`Availability: ${book2.availability}`);

console.log(`ISBN Number: ${book3.isbnNumber}`);
console.log(`Book Title: ${book3.bookTitle}`);
console.log(`Author: ${book3.author}`);
console.log(`Page Total: ${book3.pageTotal}`);
console.log(`Category: ${book3.category}`);
console.log(`Availability: ${book3.availability}`);
