// Q4 (Operation 2): Find English/Russian books published <= 2022 with at least 1 available copy.
db.books.find({ $and: [{ availableCount: { $gt: 0 } }, { publishedYear: { $lte: 2022 } }, { language: { $in: ["en", "ru"] } }] }, { title: 1, language: 1, availableCount: 1, totalCopies: 1 }).sort({ availableCount: -1 }).limit(10);
