import 'dotenv/config'
import app from './app'

const start = async () => {
    try {
        await app.listen({ port: parseInt(process.env.PORT as string) })
    } catch (err) {
        app.log.error(err)
        process.exit(1)
    }
}

start()
