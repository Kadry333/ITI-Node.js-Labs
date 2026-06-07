const {Router} = require('express');
const postController = require('../controllers/postsController');
const validate = require('../middlewares/validate');
const { createPostSchema, updatePostSchema } = require('../validations/postValidation');
const auth = require('../middlewares/auth');
const router = Router();

router.get('/',auth,postController.readPosts);
router.get('/:id', auth, postController.getPostById);
router.post('/',auth,validate(createPostSchema),postController.createPost);
router.put('/:id',auth,validate(updatePostSchema),postController.updatePost);
router.delete('/:id',auth,postController.deletePost);
module.exports = router;