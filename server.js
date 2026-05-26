import express from 'express'
import { join } from 'path'

function connect(conn, PORT) {
    const app = express()

    app.get('/', (req, res) => {
        res.setHeader('Content-Type', 'text/html')
        res.send('<html><body><h1>Bot is running</h1></body></html>')
    })

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
}

export default connect
