import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import bodyParser from "body-parser"
import mysql from 'mysql2/promise';
const app = express();
const port = 3000;
//server.listen(8080);
app.use('/static', express.static(path.dirname(fileURLToPath(import.meta.url)) + "/static"));
app.use(bodyParser.urlencoded({ extended: true }));

let getPath = function(name){
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const _retfile = path.join(__dirname, name);
    return _retfile;
}
try {
    // This local MySQL server's root account has no password.
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        port: 3307,
        password: '',
        database: '28.10',
        waitForConnections: true
    });

    const [results, fields] = await connection.query(
        'SELECT * FROM ww'
    );

    //console.log(results);
} catch (err) {
    console.error('MySQL connection/query failed:', err.message);
}

const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    port: 3307,
    password: '',
    database: '28.10'
});


app.get('/', (req, res) => {
    let file = getPath("index.html");
    res.sendFile(file);
});
app.get('/o-nas', (req, res) => {
    let file = getPath("o-nas.html");
    res.sendFile(file);
});

app.get('/oferta', (req, res) => {
    let file = getPath("oferta.html");
    res.sendFile(file);
});
app.get('/kontakt', (req, res) => {
    let file = getPath("kontakt.html");
    res.sendFile(file);
});
app.post('/kontakt', async (req, res) => {
    const data = req.body;
    //console.log(data.imie);
    console.log(req.body.imie+","+ req.body.nazwisko+","+ req.body.email+","+ req.body.tresc);
    let file = getPath("index.html");
    const { imie, nazwisko, mail, tresc } = req.body;

    await connection.execute(
        'INSERT INTO ww (imie, nazwisko, mail, tresc) VALUES (imie, nazwisko, mail, tresc)',

    );

    res.sendFile(file);
})
app.get('/api/contact-messages', async (req,res)=>{
    res.setHeader('Content-Type', 'application/json');
    const results = await connection.query(
        'SELECT * FROM ww'
    );
    res.end(JSON.stringify(results[0]));
})
app.get('/api/contact-messages/:id', async (req,res)=>{
    res.setHeader('Content-Type', 'application/json');
    const results = await connection.query(
        `SELECT * FROM ww WHERE id=${req.params.id}`
    );
    res.end(JSON.stringify(results[0]));
})


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
