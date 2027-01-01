const dbName = "library";
const libDb = db.getSiblingDB(dbName);

["books", "copies", "members", "loans", "reservations"].forEach((c) => {
  if (libDb.getCollectionNames().includes(c)) libDb.getCollection(c).drop();
});

libDb.createCollection("books", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["isbn", "title", "authors", "categories", "language", "totalCopies", "availableCount", "createdAt", "updatedAt"],
      properties: {
        isbn: { bsonType: "string", pattern: "^[0-9\\-]{10,17}$" },
        title: { bsonType: "string", minLength: 1, maxLength: 300 },
        authors: { bsonType: "array", minItems: 1, maxItems: 3, items: { bsonType: "object", required: ["name"], properties: { name: { bsonType: "string", minLength: 1 } } } },
        categories: { bsonType: "array", minItems: 1, maxItems: 5, items: { bsonType: "string", minLength: 1 } },
        publisher: { bsonType: "string", maxLength: 200 },
        publishedYear: { bsonType: "number", minimum: 1000, maximum: 2100 },
        language: { enum: ["en", "ru", "kk"] },
        totalCopies: { bsonType: "number", minimum: 0 },
        availableCount: { bsonType: "number", minimum: 0 },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});
libDb.books.createIndex({ isbn: 1 }, { unique: true });
libDb.books.createIndex({ title: 1 });
libDb.books.createIndex({ "authors.name": 1 });
libDb.books.createIndex({ categories: 1 });

libDb.createCollection("copies", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["bookId", "barcode", "status", "condition", "acquiredAt", "updatedAt"],
      properties: {
        bookId: { bsonType: "objectId" },
        barcode: { bsonType: "string", pattern: "^LIB-[0-9]{6}-[0-9]{2}$" },
        status: { enum: ["available", "on_loan", "reserved", "lost", "repair"] },
        condition: { enum: ["new", "good", "fair", "poor"] },
        location: { bsonType: "string", maxLength: 50 },
        acquiredAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});
libDb.copies.createIndex({ barcode: 1 }, { unique: true });
libDb.copies.createIndex({ bookId: 1, status: 1 });

libDb.createCollection("members", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["fullName", "email", "membershipType", "status", "joinedAt", "stats"],
      properties: {
        fullName: { bsonType: "string", minLength: 1, maxLength: 200 },
        email: { bsonType: "string", pattern: "^.+@.+\\..+$" },
        membershipType: { enum: ["student", "faculty", "staff", "public"] },
        status: { enum: ["active", "suspended", "expired"] },
        joinedAt: { bsonType: "date" },
        activeLoans: {
          bsonType: "array",
          maxItems: 10,
          items: { bsonType: "object", required: ["loanId", "bookId", "bookTitle", "copyBarcode", "dueDate"], properties: { loanId: { bsonType: "objectId" }, bookId: { bsonType: "objectId" }, bookTitle: { bsonType: "string" }, copyBarcode: { bsonType: "string" }, dueDate: { bsonType: "date" } } }
        },
        activeReservations: {
          bsonType: "array",
          maxItems: 5,
          items: { bsonType: "object", required: ["reservationId", "bookId", "bookTitle", "position"], properties: { reservationId: { bsonType: "objectId" }, bookId: { bsonType: "objectId" }, bookTitle: { bsonType: "string" }, position: { bsonType: "number", minimum: 1 } } }
        },
        stats: { bsonType: "object", required: ["totalLoans", "overdueCount", "finesOwed"], properties: { totalLoans: { bsonType: "number", minimum: 0 }, overdueCount: { bsonType: "number", minimum: 0 }, finesOwed: { bsonType: "number", minimum: 0 } } }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});
libDb.members.createIndex({ email: 1 }, { unique: true });
libDb.members.createIndex({ "activeLoans.dueDate": 1 });

libDb.createCollection("loans", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["bookId", "copyId", "memberId", "bookTitle", "copyBarcode", "borrowedAt", "dueDate", "status", "renewals"],
      properties: {
        bookId: { bsonType: "objectId" },
        copyId: { bsonType: "objectId" },
        memberId: { bsonType: "objectId" },
        bookTitle: { bsonType: "string", maxLength: 300 },
        copyBarcode: { bsonType: "string", pattern: "^LIB-[0-9]{6}-[0-9]{2}$" },
        borrowedAt: { bsonType: "date" },
        dueDate: { bsonType: "date" },
        returnedAt: { bsonType: ["date", "null"] },
        status: { enum: ["active", "returned", "overdue", "lost"] },
        renewals: { bsonType: "number", minimum: 0, maximum: 2 }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});
libDb.loans.createIndex({ memberId: 1, status: 1 });
libDb.loans.createIndex({ copyId: 1, status: 1 });
libDb.loans.createIndex({ dueDate: 1, status: 1 });

libDb.createCollection("reservations", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["bookId", "memberId", "bookTitle", "status", "position", "createdAt"],
      properties: {
        bookId: { bsonType: "objectId" },
        memberId: { bsonType: "objectId" },
        bookTitle: { bsonType: "string", maxLength: 300 },
        status: { enum: ["waiting", "ready", "fulfilled", "cancelled", "expired"] },
        position: { bsonType: "number", minimum: 1 },
        createdAt: { bsonType: "date" },
        expiresAt: { bsonType: ["date", "null"] }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});
libDb.reservations.createIndex({ bookId: 1, status: 1, createdAt: 1 });
libDb.reservations.createIndex({ memberId: 1, status: 1 });

print("All 5 collections and indexes created successfully.");
