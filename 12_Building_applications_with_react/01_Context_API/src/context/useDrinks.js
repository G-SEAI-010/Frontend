import { use } from 'react'
import { DrinksContext } from './DrinksContext.js'

export function useDrinks() {
  return use(DrinksContext)
}
