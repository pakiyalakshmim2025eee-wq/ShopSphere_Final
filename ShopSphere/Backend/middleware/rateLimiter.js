const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs : 60*1000,
    limit : 5,
    message : {
        success : false,
        message : "Too Many Request Please Try Again Later"
    }
})

module.exports = limiter;