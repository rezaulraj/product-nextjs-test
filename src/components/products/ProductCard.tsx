"use client";

import { useState } from "react";
import { Product } from "@/types";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/lib/store";
import { deleteProduct } from "@/lib/store/productsSlice";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleEdit = () => {
    router.push(`/products/edit/${product.id}`);
  };

  const handleView = () => {
    router.push(`/products/${product.slug}`);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await dispatch(deleteProduct(product.id)).unwrap();
      setShowDeleteModal(false);
    } catch (error) {
      console.error("Failed to delete product:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const mainImage =
    product.images && product.images.length > 0 ? product.images[0] : null;

  return (
    <>
      <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-[#EFF1F3]">
        {mainImage && !imageError ? (
          <div className="h-48 bg-gray-200 overflow-hidden relative">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              className="object-cover"
              onError={handleImageError}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ) : (
          <div className="h-48 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">No Image</span>
          </div>
        )}

        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-lg text-[#0D1821] truncate flex-1">
              {product.name}
            </h3>
            <span className="bg-[#4E6E5D] text-white text-sm px-2 py-1 rounded-full ml-2">
              ${product.price}
            </span>
          </div>

          <p className="text-[#0D1821]/70 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>

          <div className="flex justify-between items-center mb-3">
            <span className="text-sm text-[#0D1821]/60 bg-[#EFF1F3] px-2 py-1 rounded">
              {product.category.name}
            </span>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={handleView}
              className="flex-1 bg-[#0D1821] hover:bg-[#1a2a3a] text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            >
              View
            </button>
            <button
              onClick={handleEdit}
              className="flex-1 bg-[#AD8A64] hover:bg-[#9c7a54] text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="flex-1 bg-[#A44A3F] hover:bg-[#8a3a30] text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            >
              Delete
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
            Are you sure you want to delete <strong>"{product.name}"</strong>?
            This action cannot be undone.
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
    </>
  );
}
