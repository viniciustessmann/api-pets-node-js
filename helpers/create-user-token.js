const jwt = require('jsonwebtoken')

const createUserToken = async (user, req, res) => {

    const token = jwt.sign({
        name: user.name,
        id: user.id
    }, "nossosecret123*")

    res.status(200).json({
        message: 'Atenticado com sucesso!',
        token: token,
        userId: user.id
    })
}

module.exports = createUserToken