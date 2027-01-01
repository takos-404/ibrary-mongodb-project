// Q6 (Operation 5): List all active loans for a specific member using loans collection.
const m = db.members.findOne({ status: "active", "stats.totalLoans": { $gt: 0 } });
db.loans.find({ memberId: m._id, status: "active" }, { _id: 0, bookTitle: 1, copyBarcode: 1, borrowedAt: 1, dueDate: 1 }).sort({ dueDate: 1 });
