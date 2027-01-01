// Q1 (Operation 8): Add a new book to the library catalogue.
db.books.insertOne({ isbn: "978-1492078005", title: "Head First Design Patterns", authors: [{ name: "Eric Freeman" }, { name: "Elisabeth Robson" }], categories: ["Software Engineering"], publisher: "O'Reilly", publishedYear: 2020, language: "en", totalCopies: 0, availableCount: 0, createdAt: new Date(), updatedAt: new Date() });
