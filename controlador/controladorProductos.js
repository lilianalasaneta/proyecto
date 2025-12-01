import ServicioProducto from '../servicio/servicioProducto.js'


class ControladorProductos {
    #servicioProducto = null

    constructor() {
        this.#servicioProducto = new ServicioProducto()
    }

    obtenerProductos = async (req,res) => {
        try {
            const { id } = req.params
            const productoS = await this.#servicioProducto.obtenerProductos(id)
            res.json(productoS)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }
    }

    guardarProducto = async (req,res) => {
        try {
            const producto = req.body

            delete producto.id

            //validación genérica
            if(!Object.keys(producto).length) throw new Error('El producto está vacío')

            const productoGuardado = await this.#servicioProducto.guardarProducto(producto)
            res.json(productoGuardado)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }
    }

    actualizarProducto = async (req,res) => {
        try {
            const { id } = req.params
            const producto = req.body

            const productoActualizado = await this.#servicioProducto.actualizarProducto(id, producto)
            res.json(productoActualizado)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }            
    }

    borrarProducto = async (req,res) => {
        try {
            const { id } = req.params
            const productoEliminado = await this.#servicioProducto.borrarProducto(id)
            res.json(productoEliminado)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }            
    }
}


export default ControladorProductos