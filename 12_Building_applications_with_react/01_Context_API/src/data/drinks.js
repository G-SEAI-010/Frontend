export async function listDrinks(signal) {
  const response = await fetch('/drinks.json', { signal })
  if (!response.ok) {
    throw new Error('Die Getränkeliste konnte nicht geladen werden.')
  }

  return response.json()
}
