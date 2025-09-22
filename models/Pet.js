const { DataTypes } = require('sequelize')
const db = require('../db/conn')
const User = require('./User')

const Pet = db.define('Pet', {
    name: {
        type: DataTypes.STRING,
        require: true,
    },

    age: {
        type: DataTypes.INTEGER,
        require: true
    },
    weight: {
        type: DataTypes.FLOAT,
        require: true,
    },
    available: {
        type: DataTypes.BOOLEAN,
        require: true,
    },
})

Pet.belongsTo(User)
User.hasMany(Pet)

module.exports = Pet