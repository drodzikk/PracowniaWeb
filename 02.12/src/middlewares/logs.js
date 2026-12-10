import db from '../mongo.js';

let errors = db.collection('errorLogs');
let access = db.collection('accessLogs');
const ErrorLog = async function(err,  req, res, next){

    await errors.insertOne({
        errorMessage: err.message,
        errorStack: err.stack,
        data: req.body,
        time: new Date(),
        url : req.originalUrl,
        }

    );
    res.status(err.statusCode||500).json({ error: err.message });

}

const AccessLog = async function(req, res, next){
    await access.insertOne({
        method : req.method,
        data: req.body,
        time: new Date(),
        url : req.originalUrl,
    });
    next();
}

export {ErrorLog, AccessLog} ;