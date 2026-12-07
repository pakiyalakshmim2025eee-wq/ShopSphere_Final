const multer = require('multer');
const path = require('path')
const uploadLocal = multer({
    storage : multer.diskStorage({
        destination : "uploads/",
        filename : (req,file,cb) => {
            cb(null,Date.now()+path.extname(file.originalname))
        }
    }),
    limits : {filesize : 2*1024*1024}
})
const uploadCloud = multer({
    storage : multer.memoryStorage(),
    limits : {fileSize : 2*1024*1024}
})
module.exports = {uploadLocal , uploadCloud}