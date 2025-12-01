import ServicioPedido from '../servicio/servicioPedido.js'


class ControladorPedidos {
    #servicioPedido = null

    constructor() {
        this.#servicioPedido = new ServicioPedido()
    }

    obtenerPedidos = async (req,res) => {
        try {
            const pedidos = await this.#servicioPedido.obtenerPedidos()
            res.json(pedidos)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }
    }

    guardarPedido = async (req,res) => {
        try {
            const pedido = req.body

            console.log(pedido)

            //validación genérica
            if(!Object.keys(pedido).length) throw new Error('El pedido está vacío')

            const pedidoGuardado = await this.#servicioPedido.guardarPedido(pedido)
            res.json(pedidoGuardado)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }
    }
}


export default ControladorPedidos