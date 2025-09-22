const express = require('express')
const conn = require('./db/conn')
const UsersRouter = require('./routes/UsersRouter')
const PetsRouter = require('./routes/PetsRouter')
const app = express()

app.use(express.urlencoded({extends: true}))
app.use(express.json())


app.use('/users', UsersRouter)
app.use('/pets', PetsRouter)

conn.sync({force: false}).then( () => {
    app.listen(3000, () => console.log('start on port 3000'))
})