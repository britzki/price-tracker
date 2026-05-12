import cron from 'node-cron'
import { getProductPrice } from '../services/mercadolivre.js'
import supabase from '../services/supabase.js'

const PRODUCTS = ['1', '2', '3']

export function startPriceJob() {
  cron.schedule('*/10 * * * *', async () => {
    console.log('Rodando coleta de preços...')
    for (const id of PRODUCTS) {
      try {
        const product = await getProductPrice(id)
        const { error } = await supabase.from('price_history').insert(product)
        if (error) throw error
        console.log(`Salvo: ${product.product_name} — R$${product.price}`)
      } catch (err) {
        console.error(`Erro no produto ${id}:`, err.message)
      }
    }
  })
}