import express from 'express'

const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('You are in the home page!')
})

app.listen(port, () => {
    console.log(`The server is listening on port ${port}`)
})