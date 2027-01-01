// Q5 (Operation 2): List usable copies that are neither lost nor in repair and not on loan.
db.copies.find({ $nor: [{ status: "lost" }, { status: "repair" }], status: { $ne: "on_loan" }, condition: { $not: { $eq: "poor" } } }).limit(15);
