import express from 'express'
import Controlador from '../controlador/controladorPedidos.js'


class Router {
    #controladorPedidos = null
    constructor() {
        this.#controladorPedidos = new Controlador()
    }

    config() {
        const router = express.Router()

        router.get('/',this.#controladorPedidos.obtenerPedidos)
        router.post('/', this.#controladorPedidos.guardarPedido)

        return router
    }
}

export default Router