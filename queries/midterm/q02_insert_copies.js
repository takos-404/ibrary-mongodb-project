// Q2 (Operation 8): Add two physical copies for a newly added book.
const book = db.books.findOne({ isbn: "978-1492078005" });
db.copies.insertMany([
  { bookId: book._id, barcode: "LIB-000099-01", status: "available", condition: "new", location: "Shelf A-1", acquiredAt: new Date(), updatedAt: new Date() },
  { bookId: book._id, barcode: "LIB-000099-02", status: "available", condition: "new", location: "Shelf A-1", acquiredAt: new Date(), updatedAt: new Date() }
]);
db.books.updateOne({ _id: book._id }, { $inc: { totalCopies: 2, availableCount: 2 } });
