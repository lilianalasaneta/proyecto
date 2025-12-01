import { MongoClient } from "mongodb"
import config from '../config.js'

class ConexionMongoDB {
    static connectionOK = false
    static db = null

    static conectar = async () => {
        try {
            console.log('Conectando a la base de datos...')
            const client = new MongoClient(config.STRCNX)
            await client.connect()
            console.log('Base de datos conectada!')

            ConexionMongoDB.db = client.db(config.BASE)

            ConexionMongoDB.connectionOK = true
        }
        catch(error) {
            console.log(`Error en conexión de base de datos: ${error.message}`)
        }
    }
}

export default ConexionMongoDB