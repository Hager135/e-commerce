import { Category, Product, SubCategory } from "@/app/products/page";

export async function getSingleCategory(id: string): Promise<Category  | undefined> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`);
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}

export async function getSubcategoriesOnCategory(categoryId: string): Promise<SubCategory[] | undefined> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}/subcategories`);
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}

export async function getProductsByCategory(categoryId: string): Promise<Product[] | undefined> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${categoryId}`);
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}

export async function getProductsBySubcategory(subcategoryId: string): Promise<Product[] | undefined> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?subcategory[in]=${subcategoryId}`);
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}