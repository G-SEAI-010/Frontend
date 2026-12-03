import { useNavigate, useParams } from 'react-router'
import { DrinkForm } from '../components/DrinkForm.jsx'
import { DrinkList } from '../components/DrinkList.jsx'
import { useDrinks } from '../context/useDrinks.js'

export function DrinksPage() {
  const { drinks, loadStatus } = useDrinks()
  const { filter } = useParams()
  const navigate = useNavigate()
  const showOnlyMenu = filter === 'menu'

  if (loadStatus === 'loading') {
    return <p role="status">Getränke werden geladen …</p>
  }

  if (loadStatus === 'error') {
    return <p role="alert">Getränke konnten nicht geladen werden.</p>
  }

  const visibleDrinks = showOnlyMenu ? drinks.filter((drink) => drink.onMenu) : drinks

  function handleFilterChange(event) {
    const path = event.currentTarget.checked ? '/drinks/filter/menu' : '/drinks/filter'
    navigate(path)
  }

  return (
    <>
      <label className="flex items-center gap-2">
        <input
          className="checkbox checkbox-sm"
          type="checkbox"
          checked={showOnlyMenu}
          onChange={handleFilterChange}
        />
        Nur Drinks auf der Karte
      </label>
      <DrinkList drinks={visibleDrinks} />
      <DrinkForm />
    </>
  )
}
