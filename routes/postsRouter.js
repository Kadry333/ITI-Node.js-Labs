const {Router} = require('express');
const postController = require('../controllers/postsController');
const {createPostValidation} = require('../middleware/postValidation');
const router = Router();

router.get('/',postController.readPosts);
router.get('/:id',postController.getPostById);
router.post('/',createPostValidation,postController.createPost);
router.put('/:id',postController.updatePost);
router.delete('/:id',postController.deletePost);
module.exports = router;