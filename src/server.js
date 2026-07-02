import app from './app.js'
import { connectDB } from './config/db.js'

const PORT = process.env.PORT || 4000

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API escuchando en http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.error('No se pudo conectar a la base de datos', error)
    process.exit(1)
  })
