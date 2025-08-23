import { Request, Response, Router } from "express"

export const router = Router()

router.get("/list", getProducts)
router.get('/detail', detailProduct)


function getProducts (req: Request, res: Response) {
 res.send('list of products')
}

function detailProduct (req: Request, res: Response) {
  res.send('detail of products')
}