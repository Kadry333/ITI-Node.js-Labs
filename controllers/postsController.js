const postService = require('../services/postService');
const ApiError = require('../utils/ApiError');
const readPosts = async (req,res) => {

    const data = await postService.readPosts();

    const posts = data.map(post => {

        const postObject = post.toObject();

        postObject.isOwner =
            post.userId.toString() ===
            req.user._id.toString();

        return postObject;
    });

    res.status(200).json({
        message:"Posts found",
        data: posts
    });
}
const getPostById = async (req,res,next) => {
    const post = await postService.getPostById(req.params.id);
    if(!post){
        return next(new ApiError("post not found",404));
    }
    const postObject = post.toObject();

postObject.isOwner =
    post.userId.toString() ===
    req.user._id.toString();
    res.status(200).json({
    message: "Post found",
    post: postObject
});
}
const createPost = async (req,res,next) => {
    const post = await postService.createPost({
    title: req.body.title,
    content: req.body.content,
    userId: req.user._id
});
    res.status(201).json({message:"Post created Successfully",post});
}
const updatePost = async (req,res,next) => {
    const existingPost = await postService.getPostById(
    req.params.id
);
    if(!existingPost){
        return next(new ApiError("post not found",404));
    }
    if (
    existingPost.userId.toString() !==
    req.user._id.toString()
) {
    return next(
        new ApiError(
            "You can only edit your own posts",
            403
        )
    );
}
    const post = await postService.updatePost(req.params.id,req.body);
    res.status(200).json({message:"Post updated Successfully",post});
}
const deletePost = async (req,res,next) => {
    const existingPost = await postService.getPostById(
    req.params.id
);
    if(!existingPost){
        return next(new ApiError("post not found",404));
    }
    if (
    existingPost.userId.toString() !==
    req.user._id.toString()
) {
    return next(
        new ApiError(
            "You can only delete your own posts",
            403
        )
    );
}
    const post = await postService.deletePost(req.params.id);
    res.status(200).json({message:"Post deleted Successfully",post});
}
module.exports = {
    readPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};