import { FastifyInstance, errorCodes } from "fastify";
import fp from 'fastify-plugin'
import { hasZodFastifySchemaValidationErrors } from "fastify-type-provider-zod";

class NotFound extends Error {
    statusCode?: number;

    constructor(message: string) {
        super(message)
        this.message = message
        this.statusCode = 404
    }
}

export default fp(async (fastify: FastifyInstance, options: Object) => {

    fastify.setErrorHandler((err, req, rep) => {
        if(hasZodFastifySchemaValidationErrors(err)) {
            return rep.code(400).send({
                error: "Bad Request",
                message: "Validation Error",
                statusCode: 400,
                details: {
                    issues: err.message,
                    method: req.method,
                    url: req.url
                }
            })
        }
    })
})