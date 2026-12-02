import { useEffect, useState } from 'react'
import { useDrinks } from '../context/useDrinks.js'

export function DrinkForm() {
  const { addDrink } = useDrinks()
  const [name, setName] = useState('')
  const [addedDrink, setAddedDrink] = useState(null)

  useEffect(() => {
    if (!addedDrink) return

    const timerId = setTimeout(() => setAddedDrink(null), 3000)
    return () => clearTimeout(timerId)
  }, [addedDrink])

  function handleSubmit(event) {
    event.preventDefault()
    const drinkName = name.trim()
    if (!drinkName) return

    const drink = addDrink(drinkName)
    setName('')
    setAddedDrink(drink)
  }

  return (
    <form className="grid gap-2" onSubmit={handleSubmit}>
      <label htmlFor="drink-name">Name des Drinks</label>
      <input
        className="input w-full max-w-sm"
        id="drink-name"
        name="name"
        value={name}
        onChange={(event) => setName(event.currentTarget.value)}
        required
      />
      <button className="btn btn-primary btn-sm w-fit" type="submit">Drink hinzufügen</button>
      {addedDrink && <p role="status">{addedDrink.name} wurde hinzugefügt.</p>}
    </form>
  )
}
