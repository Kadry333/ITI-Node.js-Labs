const { Router } = require('express');
const userController = require('../controllers/usersController');
const validate = require('../middlewares/validate');
const { signupSchema, loginSchema } = require('../validations/userValidation');
const auth = require('../middlewares/auth');
const restrictTo = require('../middlewares/restrictTo');
const router = Router();

router.get('/', auth, restrictTo('admin'), userController.readUsers);

router.get('/:id', userController.getUserById);

router.post('/signup', validate(signupSchema), userController.signup);
router.post('/login', validate(loginSchema), userController.login);

router.put('/:id', userController.updateUser);

router.delete('/:id', userController.deleteUser);

module.exports = router;