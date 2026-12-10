
import "dotenv/config";
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);

// Database Name
const dbName = 'myProject';

        await client.connect();
        console.log('Connected successfully to server');

        // Select database
        const db = client.db(dbName);

        // Select collection
        const documents = db.collection('documents');


export default db;

