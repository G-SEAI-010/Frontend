import { useEffect, useState } from "react";
import { getProduct } from "./api/products";
import { type Product } from "./schemas/product";

const App = () => {
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getProduct(2, controller.signal);
        setProduct(data);
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError(err instanceof Error ? err.message : "Unbekannter Fehler");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, []);

  if (isLoading) return <p>Produkt wird geladen...</p>;
  if (error) return <pre style={{ color: "crimson" }}>{error}</pre>;
  if (!product) return <p>Kein Produkt gefunden.</p>;

  return (
    <main>
      <h1>{product.title.toUpperCase()}</h1>
      <p>Kategorie: {product.category}</p>
      <p>Preis inkl. MwSt.: €{(product.price * 1.19).toFixed(2)}</p>
      <img src={product.image} alt={product.title} width={160} />
    </main>
  );
};

export default App;
