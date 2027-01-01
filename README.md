# Library Management — MongoDB Midterm Project

**Team:** Tangzharyk Rakhmetov, Medeu Tasbergen (SE-2532)

## Tools & Versions
- MongoDB Community Server 8.x+ (or Atlas M0)
- mongosh 2.x+
- mongoimport 100.x+
- Python 3.10+
- Node.js 18+ (npm install mongodb)

## Rebuild Database from Scratch
1. Create collections with jsonSchema validators and indexes:
   mongosh "mongodb://127.0.0.1:27017" schema/create_collections.js
2. Generate realistic dataset:
   python data/generate_data.py
3. Import data (Extended JSON):
   mongoimport --uri "mongodb://127.0.0.1:27017" --db library --collection books --file data/books.json --jsonArray
   mongoimport --uri "mongodb://127.0.0.1:27017" --db library --collection copies --file data/copies.json --jsonArray
   mongoimport --uri "mongodb://127.0.0.1:27017" --db library --collection members --file data/members.json --jsonArray
   mongoimport --uri "mongodb://127.0.0.1:27017" --db library --collection loans --file data/loans.json --jsonArray
   mongoimport --uri "mongodb://127.0.0.1:27017" --db library --collection reservations --file data/reservations.json --jsonArray
4. Run sample query:
   mongosh "mongodb://127.0.0.1:27017/library" queries/midterm/q03_search_books.js
5. Run Node.js app script:
   npm install mongodb
   node app/library_app.js
