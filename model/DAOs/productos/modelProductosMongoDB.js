import { ObjectId } from "mongodb"
import ModelConexionMongoDB from "../../modelConexionMongoDB.js"

class ModelProductosMongoDB {
    constructor() {}

    obtenerProductos = async () => {
        if(!ModelConexionMongoDB.connectionOK) throw new Error('ERROR CONEXION BASE DE DATOS') 

        const productos = await ModelConexionMongoDB.db.collection('productos').find({}).toArray()
        return productos
    }


    obtenerProducto = async id => {
        if(!ModelConexionMongoDB.connectionOK) throw new Error('ERROR CONEXION BASE DE DATOS') 

        const producto = await ModelConexionMongoDB.db.collection('productos').findOne({_id: ObjectId.createFromHexString(id)})
        return producto
    }


    guardarProducto = async producto => {
        if(!ModelConexionMongoDB.connectionOK) throw new Error('ERROR CONEXION BASE DE DATOS') 

        await ModelConexionMongoDB.db.collection('productos').insertOne(producto)
        return producto
    }


    actualizarProducto = async (id, producto) => {
        if(!ModelConexionMongoDB.connectionOK) throw new Error('ERROR CONEXION BASE DE DATOS') 

        await ModelConexionMongoDB.db.collection('productos').updateOne(
            {_id: ObjectId.createFromHexString(id)},
            { $set: producto }
        )
        const productoActualizado = await this.obtenerProducto(id)
        return productoActualizado
    }


    borrarProducto = async id => {
        if(!ModelConexionMongoDB.connectionOK) throw new Error('ERROR CNX BASE DE DATOS') 

        const productoEliminado = await this.obtenerProducto(id)
        await ModelConexionMongoDB.db.collection('productos').deleteOne({_id: ObjectId.createFromHexString(id)})
        return productoEliminado
    }
}


export default ModelProductosMongoDB