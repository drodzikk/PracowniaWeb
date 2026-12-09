
import { MongoClient } from 'mongodb';

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'myProject';

async function main() {
    try {
        // Connect to MongoDB
        await client.connect();
        console.log('Connected successfully to server');

        // Select database
        const db = client.db(dbName);

        // Select collection
        const documents = db.collection('documents');

        // Insert your first document
        const result = await documents.insertOne({
            name: 'John',
            age: 25,
            email: 'john@example.com'
        });

        console.log('Document inserted successfully!');
        console.log('Inserted ID:', result.insertedId);

        return 'done.';
    } finally {
        await client.close();
    }
}

main()
    .then(console.log)
    .catch(console.error);
