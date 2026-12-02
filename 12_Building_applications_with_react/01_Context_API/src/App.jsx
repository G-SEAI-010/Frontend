import { Header } from './components/Header.jsx'
import { DrinksProvider } from './context/DrinksProvider.jsx'
import { DrinksOverview } from './components/DrinksOverview.jsx'

export default function App() {
  return (
    <DrinksProvider>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Header />
        <main className="space-y-6">
          <DrinksOverview />
        </main>
      </div>
    </DrinksProvider>
  )
}
