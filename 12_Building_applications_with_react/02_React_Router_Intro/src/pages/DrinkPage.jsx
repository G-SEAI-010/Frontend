import { Link, useParams } from 'react-router'
import { useDrinks } from '../context/useDrinks.js'

export function DrinkPage() {
  const { id } = useParams()
  const { drinks, loadStatus } = useDrinks()

  if (loadStatus === 'loading') {
    return <p role="status">Getränke werden geladen …</p>
  }

  if (loadStatus === 'error') {
    return <p role="alert">Getränke konnten nicht geladen werden.</p>
  }

  const drink = drinks.find((drink) => drink._id === id)

  if (!drink) {
    return (
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Drink nicht gefunden</h2>
        <Link className="link" to="/">Zur Übersicht</Link>
      </section>
    )
  }

  return (
    <section className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title">{drink.name}</h2>
        <p>{drink.onMenu ? 'Auf der Karte' : 'Nicht auf der Karte'}</p>
        <Link className="link w-fit" to="/">Zur Übersicht</Link>
      </div>
    </section>
  )
}
