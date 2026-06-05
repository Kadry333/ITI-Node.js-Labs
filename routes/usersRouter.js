const { Router } = require('express');
const userController = require('../controllers/usersController');

const router = Router();

router.get('/', userController.readUsers);

router.get('/:id', userController.getUserById);

router.post('/', userController.createUser);

router.put('/:id', userController.updateUser);

router.delete('/:id', userController.deleteUser);

module.exports = router;