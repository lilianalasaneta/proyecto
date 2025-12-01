import express from 'express'

import ControladorUpload from '../controlador/controladorUpload.js'

import multer from 'multer'

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './public/tmp/mis-uploads')
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
})

const upload = multer({storage: storage})


class Router {
    #controladorUpload = null
    constructor() {
        this.#controladorUpload = new ControladorUpload()
    }

    config() {
        const router = express.Router()

        router.post('/', upload.single('archivo'), this.#controladorUpload.recibirArchivo)

        return router
    }
}

export default Router