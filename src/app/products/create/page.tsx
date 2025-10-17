"use client";

import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState, AppDispatch } from "@/lib/store";
import { createProduct } from "@/lib/store/productsSlice";
import ProductForm from "@/components/products/ProductForm";
import { ProductFormData } from "@/types";
import { useState } from "react";

export default function CreateProductPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading, error } = useSelector((state: RootState) => state.products);
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );
  const [localError, setLocalError] = useState<string>("");

  if (!isAuthenticated) {
    router.push("/login");
    return null;
  }

  const handleSubmit = async (formData: ProductFormData) => {
    try {
      const filteredImages = formData.images.filter((img) => img.trim() !== "");

      await dispatch(
        createProduct({
          ...formData,
          images: filteredImages,
        })
      ).unwrap();

      router.push("/products");
    } catch (err) {
      setLocalError("Failed to create product. Please try again.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0D1821]">
          Create New Product
        </h1>
        <p className="text-[#0D1821]/70 mt-1">
          Add a new product to your catalog
        </p>
      </div>

      {(error || localError) && (
        <div className="bg-[#A44A3F] text-white p-4 rounded-lg mb-6">
          Error: {error || localError}
        </div>
      )}

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <ProductForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
