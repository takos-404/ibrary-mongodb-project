// Q3 (Operation 1): Search books by title or embedded author name (top 10, newest first).
db.books.find({ $or: [{ title: { $regex: "clean", $options: "i" } }, { "authors.name": { $regex: "martin", $options: "i" } }] }, { _id: 0, title: 1, authors: 1, isbn: 1, availableCount: 1, publishedYear: 1 }).sort({ publishedYear: -1 }).limit(10);
