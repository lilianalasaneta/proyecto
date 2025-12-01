import ModelConexionMongoDB from "../../modelConexionMongoDB.js"

class ModelPedidosMongoDB {
    constructor() {}

    obtenerPedidos = async () => {
        if(!ModelConexionMongoDB.connectionOK) throw new Error('ERROR CNX BASE DE DATOS') 

        const pedidos = await ModelConexionMongoDB.db.collection('pedidos').find({}).toArray()
        return pedidos
    }

    
    guardarPedido = async pedido => {
        if(!ModelConexionMongoDB.connectionOK) throw new Error('ERROR CNX BASE DE DATOS') 
        
        await ModelConexionMongoDB.db.collection('pedidos').insertOne(pedido)
        return pedido
    }
}

export default ModelPedidosMongoDB