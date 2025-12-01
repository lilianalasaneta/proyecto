import Server from "./server.js";
import config from './config.js'
import ConexionMongoDB from "./model/modelConexionMongoDB.js";

if(
    config.MODO_PERSISTENCIA_PRODUCTOS == 'MONGODB' ||
    config.MODO_PERSISTENCIA_PEDIDOS == 'MONGODB'
) {
    await ConexionMongoDB.conectar()
}

const server = new Server(config.PORT)
server.start()