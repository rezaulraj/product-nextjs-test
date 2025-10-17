"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter, useParams } from "next/navigation";
import { RootState, AppDispatch } from "@/lib/store";
import {
  fetchProductById,
  updateProduct,
  clearCurrentProduct,
} from "@/lib/store/productsSlice";
import ProductForm from "@/components/products/ProductForm";
import { ProductFormData } from "@/types";
import { useState } from "react";

export default function EditProductPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { currentProduct, loading, error } = useSelector(
    (state: RootState) => state.products
  );
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );
  const [localError, setLocalError] = useState<string>("");

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [dispatch, isAuthenticated, router, id]);

  useEffect(() => {
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch]);

  const handleSubmit = async (formData: ProductFormData) => {
    if (!currentProduct) return;

    try {
      const filteredImages = formData.images.filter((img) => img.trim() !== "");

      await dispatch(
        updateProduct({
          id: currentProduct.id,
          productData: {
            ...formData,
            images: filteredImages,
          },
        })
      ).unwrap();

      router.push(`/products/${currentProduct.slug}`);
    } catch (err) {
      setLocalError("Failed to update product. Please try again.");
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading && !currentProduct) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4E6E5D]"></div>
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className="text-center py-12">
        <div className="text-[#0D1821]/50 text-lg">Product not found.</div>
        <button
          onClick={() => router.push("/products")}
          className="mt-4 bg-[#4E6E5D] hover:bg-[#3d5a4a] text-white px-6 py-2 rounded-lg transition-colors"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0D1821]">Edit Product</h1>
        <p className="text-[#0D1821]/70 mt-1">Update product information</p>
      </div>

      {(error || localError) && (
        <div className="bg-[#A44A3F] text-white p-4 rounded-lg mb-6">
          Error: {error || localError}
        </div>
      )}

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <ProductForm
          product={currentProduct}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </div>
    </div>
  );
}
