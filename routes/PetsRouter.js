const app = require('express')
const router = app.Router()

const PetsController = require('../controllers/PetsController')
const verifyToken = require('../helpers/verify-token')

router.post('/', PetsController.createPet)
router.get('/', verifyToken, PetsController.getPets)

module.exports = router