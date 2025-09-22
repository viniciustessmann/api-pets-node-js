const app = require('express')
const router = app.Router()

const UsersController = require('../controllers/UsersController')

router.post('/login', UsersController.login)
router.post('/', UsersController.createUser)

module.exports = router