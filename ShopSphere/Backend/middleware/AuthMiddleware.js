const jwt = require('jsonwebtoken');
const protect = async(req,res,next)=>{
    try{
        const token = req.cookies.token;
    if(!token){
        return res.status(400).json({
            message : "Do Login First"
        })
    }
    const decoded = await jwt.verify(token,process.env.JWT_SECRET);

    req.user = decoded;
    next();
    }
    catch(err){
        res.status(401).json({
            message : "Internal server error"
        })
    }

}
module.exports = {protect}