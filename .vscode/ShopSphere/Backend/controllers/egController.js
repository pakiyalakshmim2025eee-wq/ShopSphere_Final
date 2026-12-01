const getController = (req,res) =>{
    res.send("Get Route is Working .!!")
}
const postController = (req,res) =>{
    res.send("Post Route is Working .!!")
}
const putController = (req,res) =>{
    res.send("Put Route is Working .!!")
}
const deleteController = (req,res) =>{
    res.send("Delete Route is Working .!!")
}

module.exports = {getController,postController,putController,deleteController}