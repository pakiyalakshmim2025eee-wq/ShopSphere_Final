const winston = require('winston');

const auditLogger = winston.createLogger({
    level : 'info',
    format : winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports : [
        new winston.transports.File({
            filename : 'logs/audit.log'
        })
    ]
})

module.exports = auditLogger;