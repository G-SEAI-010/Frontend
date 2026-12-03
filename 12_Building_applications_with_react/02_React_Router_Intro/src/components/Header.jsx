import { NavLink } from 'react-router'
import { ThemeToggle } from './ThemeToggle.jsx'
import { useDrinks } from '../context/useDrinks.js'

export function Header() {
  const { drinks } = useDrinks()
  const menuCount = drinks.filter((drink) => drink.onMenu).length

  return (
    <header className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-3xl font-bold">Getränkekarte</h1>
        <p className="badge badge-neutral mt-2">Auf der Karte: {menuCount}</p>
      </div>
      <ThemeToggle />
      <nav className="flex basis-full flex-wrap gap-2" aria-label="Hauptnavigation">
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
        >
          Übersicht
        </NavLink>
      </nav>
    </header>
  )
}
