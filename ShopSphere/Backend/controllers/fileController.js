const File = require('../models/File');
const cloudinary = require('../config/cloudinary');
const path = require('path');
const {PutObjectCommand} = require('@aws-sdk/client-s3');
const {randomUUID} = require('crypto');
const s3 = require('../config/s3');

const diskUpload = async (req,res,next) =>{
    try{
        if(!req.file){
            return res.status(404).json({
                message : "File Not Uploaded"
            })
        }

        const file = await File.create({
            fileName : req.file.filename,
            fileUrl : `http://localhost:${process.env.PORT}/uploads/${req.file.filename}`,
            fileType : req.file.mimetype,
            fileSize : req.file.size
        })
        res.status(201).json({
            message : "File created Successfully",
            file
        })
    }catch(err){
        next(err);
    }
} 

const cloudinaryUpload = async (req,res,next) =>{
    try{
        if(!req.file){
            return res.status(400).json({
                message:"please select your file"
            })
        }

        const result =await new Promise((resolve,reject)=>{
            const stream = cloudinary.uploader.upload_stream(
                {folder : "Todo"},
                (error,result) =>{
                    if(error){
                        reject(error);
                    }
                    else{
                        resolve(result);
                    }
                }
            )
            stream.end(req.file.buffer);
        })

        const file = await File.create({
            fileName : req.file.originalname,
            fileUrl : result.secure_url,
            fileType : req.file.mimetype,
            fileSize : req.file.size
        })

        res.status(201).json({
            message : "File Created Successfully",
            file
        })

    }catch(err){
        next(err);
    }
}

const awsUpload = async(req,res,next) =>{
    try{
        if(!req.file){
            return res.status(400).json({
                message : "Please select your file"
            })
        }

        const fileName = randomUUID() + path.extname(req.file.originalname);

        const command = new PutObjectCommand({
            Bucket : process.env.AWS_BUCKET_NAME,
            Key : fileName,
            Body : req.file.buffer,
            ContentType : req.file.mimetype
        })

        await s3.send(command);

        const fileUrl = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;
        const file = await File.create({
            fileName,
            fileUrl,
            fileType : req.file.mimetype,
            fileSize : req.file.size
        })
        res.status(201).json({
            message : "File Created Successfully",
            file
        })
    }catch(err){
        next(err);
    }
}


module.exports = {diskUpload, cloudinaryUpload, awsUpload};