import { z } from "zod";
import { ProductSchema, type Product } from "../schemas/product";

export async function getProduct(
  productId: number,
  signal?: AbortSignal,
): Promise<Product> {
  if (!Number.isInteger(productId) || productId < 1 || productId > 20) {
    throw new Error("FakeStore API only has products 1 to 20.");
  }

  const response = await fetch(
    `https://fakestoreapi.com/products/${productId}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`HTTP Error ${response.status}: ${response.statusText}`);
  }

  const resData: unknown = await response.json();

  const { data, error, success } = ProductSchema.safeParse(resData);

  if (!success) {
    throw new Error(z.prettifyError(error));
  }

  return data;
}
