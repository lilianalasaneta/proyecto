import Joi from "joi"

export const validar = producto => {
    const productoSchema = Joi.object({
        nombre: Joi.string().required(),
        precio: Joi.string().required(),
        stock: Joi.string().min(0).max(999).required(),
        marca: Joi.string().required(),
        categoria: Joi.string().required(),
        descripcion_corta: Joi.string().required(),
        descripcion_larga: Joi.string(),
        foto: Joi.string().required(),
        envio: Joi.boolean().truthy("true").falsy("false").default(false)
    })

    const { error } = productoSchema.validate(producto)
    if(error) {
        return { result: false, error }
    }
    return { result: true }
}
