import { useState } from 'react'
import { DrinkForm } from './DrinkForm.jsx'
import { DrinkList } from './DrinkList.jsx'
import { useDrinks } from '../context/useDrinks.js'


export function DrinksOverview() {
  const { drinks, loadStatus } = useDrinks()
  const [showOnlyMenu, setShowOnlyMenu] = useState(false)

  if (loadStatus === 'loading') {
    return <p role="status">Getränke werden geladen …</p>
  }

  if (loadStatus === 'error') {
    return <p role="alert">Getränke konnten nicht geladen werden.</p>
  }

  const visibleDrinks = showOnlyMenu ? drinks.filter((drink) => drink.onMenu) : drinks

  /*
  let visibleDrinks

  if (showOnlyMenu === true) {
      visibleDrinks = drinks.filter((drink) => drink.onMenu)
  } else {
      visibleDrinks = drinks
  }
  */

  return (
    <>
      <label className="flex items-center gap-2">
        <input
          className="checkbox checkbox-sm"
          type="checkbox"
          checked={showOnlyMenu}
          onChange={(event) => setShowOnlyMenu(event.currentTarget.checked)}
        />
        Nur Drinks auf der Karte
      </label>
      <DrinkList drinks={visibleDrinks} />
      <DrinkForm />
    </>
  )
}