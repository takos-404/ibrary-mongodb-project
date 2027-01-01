// Q8 (Extended Reference consistency): Rename a book and sync bookTitle across loans, reservations, and members.
const b = db.books.findOne({ isbn: "978-0132300001" });
const newTitle = "Clean Code (Revised Edition)";
db.books.updateOne({ _id: b._id }, { $set: { title: newTitle, updatedAt: new Date() } });
db.loans.updateMany({ bookId: b._id }, { $set: { bookTitle: newTitle } });
db.reservations.updateMany({ bookId: b._id }, { $set: { bookTitle: newTitle } });
db.members.updateMany({ "activeLoans.bookId": b._id }, { $set: { "activeLoans.$[elem].bookTitle": newTitle } }, { arrayFilters: [{ "elem.bookId": b._id }] });
