import express from 'express'
import Controlador from '../controlador/controladorProductos.js'


class Router {
    #controladorProductos= null
    constructor() {
        this.#controladorProductos = new Controlador()
    }

    config() {
        const router = express.Router()

        router.get('/',this.#controladorProductos.obtenerProductos)
        router.post('/', this.#controladorProductos.guardarProducto)
        router.put('/:id', this.#controladorProductos.actualizarProducto)
        router.delete('/:id', this.#controladorProductos.borrarProducto)

        return router
    }
}

export default Router