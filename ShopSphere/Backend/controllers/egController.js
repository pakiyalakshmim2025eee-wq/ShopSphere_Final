const getController = (req,res) =>{
    res.status(200).json({message :"Get Route is Working .!!"})
}
const postController = (req,res) =>{
    res.status(200).json({message :"Post Route is Working .!!"})
}
const putController = (req,res) =>{
    res.status(200).json({message : "Put Route is Working .!!"})
}
const deleteController = (req,res) =>{
    res.status(200).json({message :"Delete Route is Working .!!"})
}

module.exports = {getController,postController,putController,deleteController}