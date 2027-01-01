// Q10 (Operation 7 cleanup): Delete one cancelled reservation.
db.reservations.deleteOne({ status: "cancelled" });
