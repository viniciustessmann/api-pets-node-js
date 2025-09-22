const Pet = require('../models/Pet')

module.exports = class PetsController {

    static async createPet(req, res) {

        try {
            const petCreated = await Pet.create({
                name: req.body.name,
                age: req.body.age,
                weight: req.body.weight,
                available: 0
            })

            res.json(petCreated)
        } catch (err) {
            console.log(err)
        }
    }

    static async getPets(req, res) {

        const pets = await Pet.findAll({raw: true})
        res.json(pets)
    }
}