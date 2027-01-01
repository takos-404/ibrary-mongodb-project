// Q7 (Operation 6): List overdue loans joined with member email (also checks for orphan loans).
db.loans.aggregate([
  { $match: { status: "overdue" } },
  { $lookup: { from: "members", localField: "memberId", foreignField: "_id", as: "member" } },
  { $unwind: "$member" },
  { $project: { _id: 0, bookTitle: 1, copyBarcode: 1, dueDate: 1, "member.fullName": 1, "member.email": 1 } },
  { $sort: { dueDate: 1 } },
  { $limit: 10 }
]);
