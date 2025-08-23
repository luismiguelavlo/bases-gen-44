import { Request, Response } from "express"

interface Product {
  id: number;
  name: string;
  description: string,
  isAvailable: boolean,
  price: number
}

const products: Product[] = [
  {
    id: 1,
    name: "camiseta",
    description: "camiseta nike color verde",
    isAvailable: true,
    price: 80
  },
  {
    id: 2,
    name: "zapatos",
    description: "zapatos nike color negros",
    isAvailable: false,
    price: 300
  },
]

export function getProducts (req: Request, res: Response) {
 return res.status(200).json(products)
}

export function createProduct(req: Request, res: Response){
  products.push(req.body)
  return res.status(201).json(products)
}

export function getProductById(req: Request, res: Response){
  const productId: number = +req.params.id;

  const product = products.find((p) => p.id === productId)

  if(!product){
    return res.status(404).json({
      message: "Product not found"
    })
  }

  return res.status(200).json(product)
}
//TODO: buscar como hacer para actualizar y eliminar datos del arreglo dado el id
export function updateProduct(req: Request, res: Response){
  const productId: number = +req.params.id;
  res.send("update product")
}

export function deleteProduct(req: Request, res: Response){
  const productId: number = +req.params.id;
  res.send("delete product")
}