import axios from 'axios'

export async function getProductPrice(productId) {
  const { data } = await axios.get(`https://fakestoreapi.com/products/${productId}`)
  return {
    product_id: String(data.id),
    product_name: data.title,
    price: data.price,
    available: true
  }
}