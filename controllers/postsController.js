const postService = require('../services/postService');
const readPosts = async (req,res) => {
    const data = await postService.readPosts();
    res.status(200).json({message:"Posts found",data});
}
const getPostById = async (req,res) => {
    const post = await postService.getPostById(req.params.id);
    if(!post){
        return res.status(404).json({message:"post not found"});
    }
    res.status(200).json({message:"Post found",post});
}
const createPost = async (req,res) => {
    const post = await postService.createPost(req.body);
    res.status(201).json({message:"Post created Successfully",post});
}
const updatePost = async (req,res) => {
    const post = await postService.updatePost(req.params.id,req.body);
    if(!post){
        return res.status(404).json({message:"post not found"});
    }
    res.status(200).json({message:"Post updated Successfully",post});
}
const deletePost = async (req,res) => {
    const post = await postService.deletePost(req.params.id);
    if(!post){
        return res.status(404).json({message:"post not found"});
    }
    res.status(200).json({message:"Post deleted Successfully",post});
}
module.exports = {
    readPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};