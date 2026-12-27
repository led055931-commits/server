const express = require('express')
const app = express()
const port = 3000

app.set('view engine', 'ejs')
app.use('/bs', express.static('node_modules/bootstrap/dist/css'))

const now = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Ho_Chi_Minh' }))
const pad = n => String(n).padStart(2, '0')
const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

app.get('/', (req, res) => res.render('index', { text: 'hello web server' }))

app.get('/time', (req, res) => {
  const d = now()
  const text = `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  res.render('index', { text })
})

app.get('/time/day', (req, res) => res.render('index', { text: days[now().getDay()] }))

app.listen(port, () => console.log(`http://localhost:${port}`))