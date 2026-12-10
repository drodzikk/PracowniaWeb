import express from 'express';
import {prisma} from './db.js'
import categoryRoutes from "./routes/categoryRoutes.js"
import postRoutes from "./routes/postRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import { MongoClient } from 'mongodb';
import db from "./Mongo.js";
import {AccessLog, ErrorLog} from "./middlewares/logs.js";

const app = express();
const port = 3000;
app.use(express.json());
app.use(AccessLog)

app.use(express.static('public'));
app.use("/categoryRoutes", categoryRoutes);
app.use("/postRoutes", postRoutes);
app.use("/commentRoutes", commentRoutes);
app.use(ErrorLog)

app.get("/test", async (req, res) => {
    res.json(await prisma.category.findMany());
});
app.get('/', (req, res) => {
    res.send("Hello World!");
})



app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
})