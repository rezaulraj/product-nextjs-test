"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/lib/store";
import { fetchProductBySlug, deleteProduct } from "@/lib/store/productsSlice";
import { useRouter, useParams } from "next/navigation";
import LoadingSpinner from "@/components/layout/LoadingSpinner";
import Modal from "@/components/ui/Modal";
import { useState } from "react";

export default function ProductDetailPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;

  const { currentProduct, loading, error } = useSelector(
    (state: RootState) => state.products
  );
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    if (slug) {
      dispatch(fetchProductBySlug(slug));
    }
  }, [dispatch, isAuthenticated, router, slug]);

  const handleEdit = () => {
    if (currentProduct) {
      router.push(`/products/edit/${currentProduct.id}`);
    }
  };

  const handleDelete = async () => {
    if (!currentProduct) return;

    setIsDeleting(true);
    try {
      await dispatch(deleteProduct(currentProduct.id)).unwrap();
      setShowDeleteModal(false);
      router.push("/products");
    } catch (error) {
      console.error("Failed to delete product:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  if (!isAuthenticated) {
    return <LoadingSpinner />;
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="bg-[#A44A3F] text-white p-4 rounded-lg">
        Error: {error}
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className="text-center py-12">
        <div className="text-[#0D1821]/50 text-lg">Product not found.</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
       
        {currentProduct.images && currentProduct.images.length > 0 && (
          <div className="h-96 bg-gray-200 overflow-hidden">
            <img
              src={currentProduct.images[0]}
              alt={currentProduct.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
            <h1 className="text-3xl font-bold text-[#0D1821] mb-2 sm:mb-0">
              {currentProduct.name}
            </h1>
            <span className="text-2xl font-bold text-[#4E6E5D]">
              ${currentProduct.price}
            </span>
          </div>

          <div className="flex items-center space-x-4 mb-4">
            <span className="bg-[#4E6E5D] text-white px-3 py-1 rounded-full text-sm">
              {currentProduct.category.name}
            </span>
            <span className="text-sm text-[#0D1821]/70">
              Slug: {currentProduct.slug}
            </span>
          </div>

          <p className="text-[#0D1821] mb-6 leading-relaxed">
            {currentProduct.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-sm">
            <div>
              <span className="font-semibold text-[#0D1821]">Product ID:</span>
              <p className="text-[#0D1821]/70">{currentProduct.id}</p>
            </div>
            <div>
              <span className="font-semibold text-[#0D1821]">Created:</span>
              <p className="text-[#0D1821]/70">
                {new Date(currentProduct.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div>
              <span className="font-semibold text-[#0D1821]">Updated:</span>
              <p className="text-[#0D1821]/70">
                {new Date(currentProduct.updatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>

     
          {currentProduct.images && currentProduct.images.length > 1 && (
            <div className="mb-6">
              <h3 className="font-semibold text-[#0D1821] mb-3">
                Additional Images
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {currentProduct.images.slice(1).map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${currentProduct.name} ${index + 2}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                ))}
              </div>
            </div>
          )}

       
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={handleEdit}
              className="flex-1 bg-[#AD8A64] hover:bg-[#9c7a54] text-white py-3 px-6 rounded-lg font-medium transition-colors"
            >
              Edit Product
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="flex-1 bg-[#A44A3F] hover:bg-[#8a3a30] text-white py-3 px-6 rounded-lg font-medium transition-colors"
            >
              Delete Product
            </button>
            <button
              onClick={() => router.push("/products")}
              className="flex-1 bg-[#0D1821] hover:bg-[#1a2a3a] text-white py-3 px-6 rounded-lg font-medium transition-colors"
            >
              Back to Products
            </button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Product"
      >
        <div className="space-y-4">
          <p className="text-[#0D1821]">
            Are you sure you want to delete{" "}
            <strong>"{currentProduct.name}"</strong>? This action cannot be
            undone.
          </p>
          <div className="flex space-x-3 justify-end">
            <button
              onClick={() => setShowDeleteModal(false)}
              className="px-4 py-2 text-[#0D1821] hover:bg-[#EFF1F3] rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="px-4 py-2 bg-[#A44A3F] hover:bg-[#8a3a30] text-white rounded-lg transition-colors disabled:opacity-50"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
