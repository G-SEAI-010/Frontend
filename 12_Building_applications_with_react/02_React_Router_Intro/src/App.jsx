import { Route, Routes } from 'react-router'
import { Header } from './components/Header.jsx'
import { DrinkPage } from './pages/DrinkPage.jsx'
import { DrinksPage } from './pages/DrinksPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'

export default function App() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Header />
      <main className="space-y-6">
        <Routes>
          <Route path="/" element={<DrinksPage />} />
          <Route path="/drinks/filter/:filter?" element={<DrinksPage />} />
          <Route path="/drinks/:id" element={<DrinkPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

/*

Wie sieht es in reinem React aus mehrere Seiten anzulegen:

export default function App() {
    const [page, setPage] = useState('home')

    return (
        <DrinksProvider>
            <Header />

            <nav>
                <button onClick={() => setPage('home')}>Home</button>
                <button onClick={() => setPage('drinks')}>Drinks</button>
                <button onClick={() => setPage('profile')}>Profil</button>
                <button onClick={() => setPage('settings')}>Settings</button>
            </nav>

            <main>
                {page === 'home' && <HomePage />}
                {page === 'drinks' && <DrinksPage />}
                {page === 'favorites' && <FavoritesPage />}
                {page === 'orders' && <OrdersPage />}
                {page === 'profile' && <ProfilePage />}
                {page === 'settings' && <SettingsPage />}
                {page === 'contact' && <ContactPage />}
                {page === 'about' && <AboutPage />}
                {page === 'login' && <LoginPage />}
                {page === 'register' && <RegisterPage />}
            </main>
        </DrinksProvider>
    )
}

*/
