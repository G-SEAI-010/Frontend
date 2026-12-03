import { Link, useNavigate } from 'react-router'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">404 – Seite nicht gefunden</h2>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn btn-sm" type="button" onClick={() => navigate(-1)}>
          Zurück
        </button>
        <Link className="link" to="/">Zur Übersicht</Link>
      </div>
    </section>
  )
}
