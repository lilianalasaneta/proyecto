import ModelProductosMongoDB from "./modelProductosMongoDB.js"


class ModelFactoryProductos {
    static get(tipo) {
        switch(tipo) {
            case 'MONGODB':
                console.log('*** Persistiendo en Base de Datos MongoDB (productos) ***')
                return new ModelProductosMongoDB()

            default:
                console.log('*** Persistiendo en Base de Datos MongoDB (default) (productos) ***')
                return new ModelProductosMongoDB()
        }
    }
}

export default ModelFactoryProductos