const express = require('express')
const { users } = require('./model/index')
const app = express()
const bcrypt = require('bcrypt')
//const app = require("express")()

//require("DBCONFIG.js")
require("./model/index")
app.set('view engine', 'ejs')

app.use(express.urlencoded({ extended: true }))//ssr
app.use(express.json())//external like react or vue js
// app.get('/', (req, res) => {
//     res.send("<h1>This is cool home page </h1>")
// })

// app.get('/', (req, res) => {
//     const name = 'Trency'
//     const address = 'Kirtipur'
//     res.render('home', { data: name, address })
// })

app.get('/', (req, res) => {

    res.render('home', {})
})

app.get('/about', (req, res) => {
    res.render('about')
})

app.get("/register", (req, res) => {
    res.render('auth/register')
})

app.get("/users", async (req, res) => {
    const data = await users.findAll()
    res.json({
        data
    })


})
app.post("/register", async (req, res) => {
    console.log(req.body)

    const { username, email, password } = req.body
    await users.create({
        email,
        password: bcrypt.hashSync(password, 10),
        username
    })
    res.send('Registered successfully')

})

app.get("/login", (req, res) => {
    res.render("auth/login")
})











app.use(express.static('public/css/'))


const PORT = 3000
app.listen(PORT, () => {
    console.log(`project has started at port ${PORT}`)
})

