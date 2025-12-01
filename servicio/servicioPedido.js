import config from '../config.js'
import ModelFactoryPedidos from '../model/DAOs/pedidos/modelFactoryPedidos.js'


class ServicioPedido {
    #modelPedido = null

    constructor() {
        this.#modelPedido = ModelFactoryPedidos.get(config.MODO_PERSISTENCIA_PEDIDOS)
    }


    obtenerPedidos = async function() {
        const pedidos = await this.#modelPedido.obtenerPedidos()
        return pedidos
    }


    guardarPedido = async pedido => {
        const pedidoGuardado = await this.#modelPedido.guardarPedido(pedido)
        return pedidoGuardado
    }
}


export default ServicioPedido