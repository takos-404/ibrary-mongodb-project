import json, random
from datetime import datetime, timedelta, timezone

random.seed(42)
def oid(prefix, n): return f"6720f3b891b2c3d4{prefix:02x}{n:06x}"
def iso(dt): return dt.strftime("%Y-%m-%dT%H:%M:%SZ")

now = datetime(2026, 12, 15, 10, 0, 0, tzinfo=timezone.utc)
book_titles = [
    ("Clean Code", "Robert C. Martin", "Software Engineering", "Prentice Hall", 2008, "en"),
    ("Designing Data-Intensive Applications", "Martin Kleppmann", "Databases", "O'Reilly", 2017, "en"),
    ("Introduction to Algorithms", "Thomas H. Cormen", "Algorithms", "MIT Press", 2022, "en"),
    ("The Pragmatic Programmer", "Andrew Hunt", "Software Engineering", "Addison-Wesley", 2019, "en"),
    ("MongoDB: The Definitive Guide", "Shannon Bradshaw", "Databases", "O'Reilly", 2019, "en"),
    ("Database Internals", "Alex Petrov", "Databases", "O'Reilly", 2019, "en"),
    ("Clean Architecture", "Robert C. Martin", "Software Engineering", "Prentice Hall", 2017, "en"),
    ("Operating Systems: Three Easy Pieces", "Remzi Arpaci-Dusseau", "Systems", "Arpaci-Dusseau", 2018, "en"),
    ("Computer Networks", "Andrew Tanenbaum", "Networking", "Pearson", 2021, "en"),
    ("Abai Zholy", "Mukhtar Auezov", "Literature", "Almaty", 1942, "kk"),
    ("Grokking Algorithms", "Aditya Bhargava", "Algorithms", "Manning", 2022, "ru"),
    ("Effective Java", "Joshua Bloch", "Programming", "Addison-Wesley", 2018, "en"),
    ("Learning Go", "Jon Bodner", "Programming", "O'Reilly", 2024, "en"),
    ("System Design Interview", "Alex Xu", "Software Engineering", "ByteByteGo", 2020, "en"),
    ("Structure and Interpretation", "Harold Abelson", "Computer Science", "MIT Press", 1996, "en"),
    ("Refactoring", "Martin Fowler", "Software Engineering", "Addison-Wesley", 2018, "en"),
    ("Artificial Intelligence: A Modern Approach", "Stuart Russell", "AI", "Pearson", 2020, "en"),
    ("Deep Learning", "Ian Goodfellow", "AI", "MIT Press", 2016, "en"),
    ("Code Complete", "Steve McConnell", "Software Engineering", "Microsoft Press", 2004, "en"),
    ("Computer Organization and Design", "David Patterson", "Hardware", "Morgan Kaufmann", 2020, "en"),
]

books, copies, members, loans, reservations = [], [], [], [], []
copy_idx = 1
for i, (title, author, cat, pub, year, lang) in enumerate(book_titles, start=1):
    b_id = oid(1, i)
    num_copies = 6 if i <= 5 else 2
    created = now - timedelta(days=random.randint(200, 500))
    for c in range(1, num_copies + 1):
        c_id = oid(2, copy_idx)
        copies.append({"_id": {"$oid": c_id}, "bookId": {"$oid": b_id}, "barcode": f"LIB-{i:06d}-{c:02d}", "status": "available", "condition": random.choice(["new", "good", "good", "fair"]), "location": f"Shelf {chr(65 + (i % 5))}-{(i % 20) + 1}", "acquiredAt": {"$date": iso(created + timedelta(days=5))}, "updatedAt": {"$date": iso(now - timedelta(days=random.randint(1, 30)))}})
        copy_idx += 1
    books.append({"_id": {"$oid": b_id}, "isbn": f"978-01323{i:05d}", "title": title, "authors": [{"name": author}], "categories": [cat], "publisher": pub, "publishedYear": year, "language": lang, "totalCopies": num_copies, "availableCount": num_copies, "createdAt": {"$date": iso(created)}, "updatedAt": {"$date": iso(now - timedelta(days=random.randint(1, 30)))}})

first_names = ["Aigerim", "Dias", "Alisher", "Madina", "Nurlan", "Aruzhan", "Timur", "Kamila", "Sanzhar", "Dana"]
last_names = ["Nurlanov", "Serikov", "Akhmetov", "Tolegen", "Kassymov", "Bekov", "Ospanov", "Mukashev"]
for i in range(1, 31):
    fn, ln = random.choice(first_names), random.choice(last_names)
    members.append({"_id": {"$oid": oid(3, i)}, "fullName": f"{fn} {ln}", "email": f"{fn.lower()}.{ln.lower()}.{i}@astanait.edu.kz", "membershipType": random.choice(["student", "student", "student", "faculty", "staff"]), "status": "active", "joinedAt": {"$date": iso(now - timedelta(days=random.randint(90, 600)))}, "activeLoans": [], "activeReservations": [], "stats": {"totalLoans": 0, "overdueCount": 0, "finesOwed": 0}})

for i in range(1, 151):
    l_id = oid(4, i)
    book = books[random.choices(range(len(books)), weights=[10]*5 + [2]*15, k=1)[0]]
    copy = random.choice([c for c in copies if c["bookId"]["$oid"] == book["_id"]["$oid"]])
    member = random.choice(members)
    borrowed = now - timedelta(days=random.randint(1, 180))
    due = borrowed + timedelta(days=20)
    is_active = i > 120 and len(member["activeLoans"]) < 10 and copy["status"] == "available"
    status = "active" if is_active else ("overdue" if (due < now and i % 15 == 0) else "returned")
    returned = None if status in ("active", "overdue") else iso(borrowed + timedelta(days=random.randint(3, 19)))
    loans.append({"_id": {"$oid": l_id}, "bookId": book["_id"], "copyId": copy["_id"], "memberId": member["_id"], "bookTitle": book["title"], "copyBarcode": copy["barcode"], "borrowedAt": {"$date": iso(borrowed)}, "dueDate": {"$date": iso(due)}, "returnedAt": {"$date": returned} if returned else None, "status": status, "renewals": random.choice([0, 0, 1])})
    member["stats"]["totalLoans"] += 1
    if status == "overdue":
        member["stats"]["overdueCount"] += 1
        member["stats"]["finesOwed"] += 500
    if status == "active":
        copy["status"] = "on_loan"
        book["availableCount"] = max(0, book["availableCount"] - 1)
        member["activeLoans"].append({"loanId": {"$oid": l_id}, "bookId": book["_id"], "bookTitle": book["title"], "copyBarcode": copy["barcode"], "dueDate": {"$date": iso(due)}})

for i in range(1, 121):
    r_id = oid(5, i)
    book = books[random.choices(range(len(books)), weights=[8]*5 + [1]*15, k=1)[0]]
    member = random.choice(members)
    created = now - timedelta(days=random.randint(1, 150))
    status = "waiting" if (i > 100 and len(member["activeReservations"]) < 5) else random.choice(["fulfilled", "cancelled", "expired"])
    pos = random.randint(1, 5)
    reservations.append({"_id": {"$oid": r_id}, "bookId": book["_id"], "memberId": member["_id"], "bookTitle": book["title"], "status": status, "position": pos, "createdAt": {"$date": iso(created)}, "expiresAt": {"$date": iso(created + timedelta(days=3))} if status == "ready" else None})
    if status == "waiting":
        member["activeReservations"].append({"reservationId": {"$oid": r_id}, "bookId": book["_id"], "bookTitle": book["title"], "position": pos})

for name, data in [("books", books), ("copies", copies), ("members", members), ("loans", loans), ("reservations", reservations)]:
    with open(f"data/{name}.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
print("Data generated successfully.")
