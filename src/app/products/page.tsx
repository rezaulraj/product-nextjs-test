"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/lib/store";
import {
  fetchProducts,
  searchProducts,
  setSearchQuery,
  setPage,
} from "@/lib/store/productsSlice";
import ProductList from "@/components/products/ProductList";
import SearchBar from "@/components/products/SearchBar";
import Pagination from "@/components/ui/Pagination";
import LoadingSpinner from "@/components/layout/LoadingSpinner";
import { useRouter } from "next/navigation";

export default function ProductsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { items, loading, error, pagination, searchQuery } = useSelector(
    (state: RootState) => state.products
  );
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);


  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (isAuthenticated) {
      if (debouncedSearch.trim()) {
        dispatch(searchProducts(debouncedSearch));
      } else {
        dispatch(
          fetchProducts({
            page: pagination.page,
            limit: pagination.limit,
          })
        );
      }
    }
  }, [
    dispatch,
    isAuthenticated,
    pagination.page,
    pagination.limit,
    debouncedSearch,
  ]);

  const handleSearchChange = (query: string) => {
    dispatch(setSearchQuery(query));
    if (!query.trim()) {
      dispatch(setPage(1));
    }
  };

  const handlePageChange = (page: number) => {
    dispatch(setPage(page));
  };

  if (!isAuthenticated) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0D1821]">Products</h1>
          <p className="text-[#0D1821]/70 mt-1">Manage your product catalog</p>
        </div>
        <button
          onClick={() => router.push("/products/create")}
          className="bg-[#4E6E5D] hover:bg-[#3d5a4a] text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Add New Product
        </button>
      </div>

      <SearchBar
        value={searchQuery}
        onChange={handleSearchChange}
        placeholder="Search products by name..."
      />

      {error && (
        <div className="bg-[#A44A3F] text-white p-4 rounded-lg">
          Error: {error}
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <ProductList products={items} />
          {!searchQuery.trim() && (
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}
