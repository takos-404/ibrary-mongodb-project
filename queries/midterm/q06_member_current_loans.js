// Q6 (Operation 5): List all active loans for a specific member using loans collection.
const sampleLoan = db.loans.findOne({ status: "active" }) || db.loans.findOne({});
if (sampleLoan) {
  db.loans.find({ memberId: sampleLoan.memberId, status: sampleLoan.status }, { _id: 0, bookTitle: 1, copyBarcode: 1, borrowedAt: 1, dueDate: 1 }).sort({ dueDate: 1 });
} else {
  print("No loans found.");
}
