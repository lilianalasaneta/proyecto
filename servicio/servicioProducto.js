import config from '../config.js'
import ModelFactoryProductos from '../model/DAOs/productos/modelFactoryProductos.js'
import { validar } from './validaciones/validacionesProducto.js'

class ServicioProducto {
    #modelProducto = null

    constructor() {
        this.#modelProducto = ModelFactoryProductos.get(config.MODO_PERSISTENCIA_PRODUCTOS)
    }


    obtenerProductos = async id => {
        if(id) {
            const producto = await this.#modelProducto.obtenerProducto(id)
            return producto
        }
        else {
            const productos = await this.#modelProducto.obtenerProductos()
            return productos
        }
    }


    
    guardarProducto = async producto => {
        const { result, error } = validar(producto)
        if(!result) return res.status(400).json({ error: error.message })
        const productoGuardado = await this.#modelProducto.guardarProducto(producto)
        return productoGuardado
    }



    actualizarProducto = async (id, producto) => {
        const productoActualizado = await this.#modelProducto.actualizarProducto(id, producto)
        return productoActualizado
    }



    borrarProducto = async id => {
        const productoEliminado = await this.#modelProducto.borrarProducto(id)
        return productoEliminado
    }
}


export default ServicioProducto