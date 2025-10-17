"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/lib/store";
import { Product, ProductFormData, Category } from "@/types";
import { fetchCategories } from "@/lib/store/categoriesSlice";

interface ProductFormProps {
  product?: Product;
  onSubmit: (data: ProductFormData) => void;
  loading?: boolean;
}

export default function ProductForm({
  product,
  onSubmit,
  loading = false,
}: ProductFormProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { items: categories, loading: categoriesLoading } = useSelector(
    (state: RootState) => state.categories
  );

  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    description: "",
    price: 0,
    categoryId: "",
    images: [""],
  });

  type ValidationErrors = Partial<Record<keyof ProductFormData, string | string[]>>;

  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        categoryId: product.category.id,
        images: product.images.length > 0 ? product.images : [""],
      });
    }
  }, [product]);

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (formData.price <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    if (!formData.categoryId) {
      newErrors.categoryId = "Category is required";
    }

    if (formData.images.some((img) => !img.trim())) {
      newErrors.images = ["Image URL is required"];
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleImageChange = (index: number, value: string) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  const addImageField = () => {
    setFormData({ ...formData, images: [...formData.images, ""] });
  };

  const removeImageField = (index: number) => {
    if (formData.images.length > 1) {
      const newImages = formData.images.filter((_, i) => i !== index);
      setFormData({ ...formData, images: newImages });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-[#0D1821] mb-2"
        >
          Product Name *
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E6E5D] ${
            errors.name ? "border-[#A44A3F]" : "border-gray-300"
          }`}
          placeholder="Enter product name"
        />
        {errors.name && (
          <p className="text-[#A44A3F] text-sm mt-1">{errors.name}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-[#0D1821] mb-2"
        >
          Description *
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          rows={4}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E6E5D] ${
            errors.description ? "border-[#A44A3F]" : "border-gray-300"
          }`}
          placeholder="Enter product description"
        />
        {errors.description && (
          <p className="text-[#A44A3F] text-sm mt-1">{errors.description}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="price"
          className="block text-sm font-medium text-[#0D1821] mb-2"
        >
          Price *
        </label>
        <input
          type="number"
          id="price"
          step="0.01"
          min="0"
          value={formData.price}
          onChange={(e) =>
            setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })
          }
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E6E5D] ${
            errors.price ? "border-[#A44A3F]" : "border-gray-300"
          }`}
          placeholder="Enter price"
        />
        {errors.price && (
          <p className="text-[#A44A3F] text-sm mt-1">{errors.price}</p>
        )}
      </div>
      <div>
        <label
          htmlFor="category"
          className="block text-sm font-medium text-[#0D1821] mb-2"
        >
          Category *
        </label>
        <select
          id="category"
          value={formData.categoryId}
          onChange={(e) =>
            setFormData({ ...formData, categoryId: e.target.value })
          }
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E6E5D] ${
            errors.categoryId ? "border-[#A44A3F]" : "border-gray-300"
          }`}
          disabled={categoriesLoading}
        >
          <option value="">Select a category</option>
          {categories.map((category: Category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.categoryId && (
          <p className="text-[#A44A3F] text-sm mt-1">{errors.categoryId}</p>
        )}
        {categoriesLoading && (
          <p className="text-[#0D1821]/50 text-sm mt-1">
            Loading categories...
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-[#0D1821] mb-2">
          Product Images
        </label>
        <div className="space-y-3">
          {formData.images.map((image, index) => (
            <div key={index} className="flex space-x-2">
              <input
                type="url"
                value={image}
                onChange={(e) => handleImageChange(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4E6E5D]"
                placeholder="Enter image URL"
              />
              {formData.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeImageField(index)}
                  className="px-3 py-2 bg-[#A44A3F] text-white rounded-lg hover:bg-[#8a3a30] transition-colors"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addImageField}
            className="px-4 py-2 bg-[#4E6E5D] text-white rounded-lg hover:bg-[#3d5a4a] transition-colors"
          >
            Add Another Image
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#4E6E5D] hover:bg-[#3d5a4a] text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Saving..." : product ? "Update Product" : "Create Product"}
      </button>
    </form>
  );
}
