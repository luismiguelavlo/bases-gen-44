import express from 'express';

import { router as productRouter } from './products/routes'
import { router as categoryRouter } from './categories/routes'

const app = express()
const port = 3000

app.use(express.json())

app.use('/products', productRouter)
app.use('/categories', categoryRouter)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})