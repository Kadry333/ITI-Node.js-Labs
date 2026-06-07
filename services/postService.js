
const fs = require('fs').promises;
const Post = require('../models/Post');

const readPosts = async () => {
    return await Post.find();
}

const createPost = async(posts) => {
    return await Post.create(posts);
}
const getPostById = async (id) => {
    return await Post.findById(id);
}

const updatePost = async (id,posts) => {
    return await Post.findByIdAndUpdate(id,posts,{new:true});
}

const deletePost = async(id) => {
    return await Post.findByIdAndDelete(id);

}
module.exports = {
    readPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};