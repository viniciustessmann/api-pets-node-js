const app = require('express')
const router = app.Router()

const PetsController = require('../controllers/PetsController')

router.post('/', PetsController.createPet)

module.exports = router