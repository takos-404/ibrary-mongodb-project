const { MongoClient } = require("mongodb");

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db("library");
    const books = await db.books.find({ availableCount: { $gt: 0 } }, { projection: { _id: 0, title: 1, availableCount: 1 } }).sort({ availableCount: -1 }).limit(5).toArray();
    console.log("Top available books:", books);
    const book = await db.books.findOne({});
    const member = await db.members.findOne({ status: "active" });
    const res = await db.reservations.insertOne({ bookId: book._id, memberId: member._id, bookTitle: book.title, status: "waiting", position: 1, createdAt: new Date(), expiresAt: null });
    console.log("Created reservation:", res.insertedId);
  } finally {
    await client.close();
  }
}
main().catch(console.error);
