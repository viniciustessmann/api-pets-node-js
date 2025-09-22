const createUserToken = require('../helpers/create-user-token')
const User = require('../models/User')
const bcrypt = require('bcrypt')

module.exports = class UserController {

    static async createUser(req, res) {

        const salt = bcrypt.genSaltSync()
        const hashedPassword = bcrypt.hashSync(req.body.password, salt)

        const userCreated = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
        })

        return await createUserToken(userCreated, req, res)
    }

    static async login(req, res) {
        
        const user = await User.findOne({where: {
            email: req.body.email
        }})


        const matchPassword = await bcrypt.compare(req.body.password, user.password)

        if (!matchPassword) {
            res.status(401).json({message: 'Senha incorreta'})
        }

        return await createUserToken(user, req, res)
    }
}