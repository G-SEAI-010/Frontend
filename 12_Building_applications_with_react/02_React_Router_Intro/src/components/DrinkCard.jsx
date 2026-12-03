import { Link } from 'react-router'
import { useDrinks } from '../context/useDrinks.js'

export function DrinkCard({ drink }) {
  const { toggleDrinkOnMenu } = useDrinks()

  return (
    <article className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title">
          <Link className="link link-hover" to={`/drinks/${drink._id}`}>{drink.name}</Link>
        </h2>
        <p className="text-sm">{drink.onMenu ? 'Auf der Karte' : 'Nicht auf der Karte'}</p>
        <div className="card-actions">
          <button className="btn btn-sm" type="button" onClick={() => toggleDrinkOnMenu(drink._id)}>
            {drink.onMenu ? 'Von der Karte nehmen' : 'Auf die Karte setzen'}
          </button>
        </div>
      </div>
    </article>
  )
}
