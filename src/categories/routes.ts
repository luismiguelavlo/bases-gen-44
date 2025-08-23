import { Request, Response, Router } from "express"

export const router = Router()

router.get("/list", getCatogires)
router.get('/detail', detailCategory)


function getCatogires (req: Request, res: Response) {
 res.send('list of categories')
}

function detailCategory (req: Request, res: Response) {
  res.send('detail of category')
}

