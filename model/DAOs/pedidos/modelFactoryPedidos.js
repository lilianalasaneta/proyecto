import ModelPedidosMongoDB from "./modelPedidosMongoDB.js"


class ModelFactoryPedidos {
    static get(tipo) {
        switch(tipo) {
            case 'MONGODB':
                console.log('*** Persistiendo en Base de Datos MongoDB (pedidos) ***')
                return new ModelPedidosMongoDB()

            default:
                console.log('*** Persistiendo en Base de Datos MongoDB (default) (pedidos) ***')
                return new ModelPedidosMongoDB()
        }
    }
}

export default ModelFactoryPedidos