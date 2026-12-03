import { DrinkCard } from './DrinkCard.jsx'

export function DrinkList({ drinks }) {
  if (drinks.length === 0) {
    return <p>Keine passenden Getränke.</p>
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {drinks.map((drink) => (
        <DrinkCard key={drink._id} drink={drink} />
      ))}
    </div>
  )
}
