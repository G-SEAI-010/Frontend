import { useEffect, useState } from 'react'
import { listDrinks } from '../data/drinks.js'
import { DrinksContext } from './DrinksContext.js'

export function DrinksProvider({ children }) {
  const [drinks, setDrinks] = useState([])
  const [loadStatus, setLoadStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadDrinks() {
      try {
        const loadedDrinks = await listDrinks(controller.signal)
        if (controller.signal.aborted) return

        setDrinks(loadedDrinks)
        setLoadStatus('ready')
      } catch {
        if (!controller.signal.aborted) {
          setLoadStatus('error')
        }
      }
    }

    loadDrinks()
    return () => controller.abort()
  }, [])

  function addDrink(name) {
    const drink = { _id: crypto.randomUUID(), name, onMenu: false }
    setDrinks((currentDrinks) => [...currentDrinks, drink])
    return drink
  }

  function toggleDrinkOnMenu(drinkId) {
    setDrinks((currentDrinks) =>
      currentDrinks.map((drink) =>
        drink._id === drinkId ? { ...drink, onMenu: !drink.onMenu } : drink
      )
    )
  }

  return (
    <DrinksContext.Provider value={{ drinks, loadStatus, addDrink, toggleDrinkOnMenu }}>
      {children}
    </DrinksContext.Provider>
  )
}
