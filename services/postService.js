
const fs = require('fs').promises;

const readPosts = async () => {
    const data = await fs.readFile('./data/posts.json','utf-8');
    return JSON.parse(data);
}
const writePosts = async (post) => {
    await fs.writeFile('./data/posts.json',JSON.stringify(post));
}
const createPost = async(posts) => {
    const oldPosts = await readPosts();
    const newPost = {
        id: oldPosts.length + 1,
        ...posts
    };
    oldPosts.push(newPost);
    await writePosts(oldPosts);
    return newPost;
}
const getPostById = async (id) => {
    const posts = await readPosts();
    const post = posts.find(post => post.id === Number(id));
    return post;
}

const updatePost = async (id,posts) => {
    const oldPosts = await readPosts();
    const postIndex = oldPosts.findIndex(post => post.id === Number(id));
    if(postIndex === -1){
        return null;
    }
    oldPosts[postIndex] = {
        ...oldPosts[postIndex],
        ...posts
    };
    await writePosts(oldPosts);
    return oldPosts[postIndex];
}

const deletePost = async(id) => {
    const oldPosts = await readPosts();
    const postIndex = oldPosts.findIndex(post => post.id === Number(id));
    if(postIndex === -1){
        return null;
    }
    const deletedPost =   oldPosts.splice(postIndex,1);
    await writePosts(oldPosts);
    return deletedPost

}
module.exports = {
    readPosts,
    getPostById,
    createPost,
    writePosts,
    updatePost,
    deletePost
};