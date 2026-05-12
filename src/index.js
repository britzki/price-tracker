import 'dotenv/config'
import { startPriceJob } from './jobs/priceJob.js'

startPriceJob()
console.log('Price Tracker rodando...')