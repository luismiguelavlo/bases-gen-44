import express from 'express';

import { router as productRouter } from './products/routes'

const app = express()
const port = 3000

app.use('/products', productRouter)
//app.use('/categories', ...)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
