// Q9 (Operation 4): Return one active loan: update loan, copy, and increment availableCount.
const loan = db.loans.findOne({ status: "active" });
if (loan) {
  db.loans.updateOne({ _id: loan._id }, { $set: { status: "returned", returnedAt: new Date() } });
  db.copies.updateOne({ _id: loan.copyId }, { $set: { status: "available", updatedAt: new Date() } });
  db.books.updateOne({ _id: loan.bookId }, { $inc: { availableCount: 1 } });
  db.members.updateOne({ _id: loan.memberId }, { $pull: { activeLoans: { loanId: loan._id } } });
}
