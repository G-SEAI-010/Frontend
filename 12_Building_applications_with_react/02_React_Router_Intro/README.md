# Unterschiede React vs. React mit React Router

# Mit reinem React:

- Die URL verändert sich nicht.
- Wir können keine bestimmte Unterseite als Link teilen.
- Beim Neuladen verlieren wir die aktuelle Seitenauswahl.
- Der Vor- und Zurück-Button des Browsers funktioniert nicht für unsere interne Navigation.
- Dynamische URL-Parameter müssen wir selbst implementieren.
- Wir müssen sämtliche Routing-Logik selbst verwalten.

# Direkter Vergleich:

| Funktionalität                     | Reines React mit Conditional Rendering | React Router    |
| ---------------------------------- | -------------------------------------- | --------------- |
| Unterschiedliche Seiten darstellen | Ja                                     | Ja              |
| URL-basierte Navigation            | Selbst implementieren                  | Integriert      |
| Browser History                    | Selbst implementieren                  | Integriert      |
| Dynamic Segments                   | Selbst implementieren                  | `useParams()`   |
| Optional Segments                  | Selbst implementieren                  | `:param?`       |
| Catch-All Routes                   | Selbst implementieren                  | `*`             |
| Active Navigation State            | Selbst implementieren                  | `NavLink`       |
| Programmatic Navigation            | Selbst implementieren                  | `useNavigate()` |
| Nested Routes                      | Selbst implementieren                  | Integriert      |
| Navigation ohne Document Reload    | Möglich                                | Integriert      |
