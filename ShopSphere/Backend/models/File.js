const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
    fileName : String,
    fileUrl : String,
    fileType : String,
    fileSize : Number 

})
module.exports = mongoose.model('File',fileSchema)