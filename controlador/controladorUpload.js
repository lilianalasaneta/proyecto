import ServicioUpload from '../servicio/servicioUpload.js'

class ControladorUpload {
    #servicioUpload = null

    constructor() {
        this.#servicioUpload = new ServicioUpload()
    }

    recibirArchivo = async (req,res) => {
        try {
            const file = req.file
            const urlFoto = await this.#servicioUpload.recibirArchivo(file)
            res.json({urlFoto})     
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }
    }
}


export default ControladorUpload