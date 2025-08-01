const error = require("./error");

function logger(req, res, next){
    console.log(`[${new Date().toISOString()}]`)
    next();
}
module.exports= logger;