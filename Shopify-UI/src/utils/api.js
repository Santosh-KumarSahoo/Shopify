const BASE_URL = "http://localhost:8080";

export const fetchProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    return await response.json();
  } catch (error) {
    console.log("Error fetching products:", error);
    return [];
  }
};