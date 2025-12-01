import express from 'express'
import RouterProductos from './router/routerProductos.js'
import RouterPedidos from './router/routerPedidos.js'
import RouterUpload from './router/routerUpload.js'

import cors from 'cors'

class Server {
    #port = null
    #routerProductos = null
    #routerPedidos = null
    #routerUpload = null

    constructor(port) {
        this.#port = port
        this.#routerProductos = new RouterProductos()
        this.#routerPedidos = new RouterPedidos()
        this.#routerUpload = new RouterUpload()
    }

    start() {
        const app = express()
        app.use(cors())
        app.use(express.json())
        app.use(express.static('public')) 
        app.use('/api/productos', this.#routerProductos.config())
        app.use('/api/pedidos', this.#routerPedidos.config())
        app.use('/api/upload', this.#routerUpload.config())

        const PORT = this.#port
        const server = app.listen(PORT, () => console.log(`Servidor http express escuchando en http://localhost:${PORT}`))
        server.on('error', error => console.log(`Error en servidor http: ${error.message}`))
    }
}

export default Server