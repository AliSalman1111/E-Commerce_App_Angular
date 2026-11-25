

export interface IcartResponse {
  status: string
  message: string
  numOfCartItems: number
  cartId: string
  data: Icart
}

export interface Icart {
  _id: string
  cartOwner: string
  products: Product[]
  createdAt: string
  updatedAt: string
  __v: number
  totalCartPrice: number
}

export interface Product {
  count: number
  _id: string
  product: string
  price: number
}
