"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { logout } from "@/lib/store/authSlice";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Header() {
  const dispatch = useDispatch();
  const router = useRouter();
  const email = useSelector((state: RootState) => state.auth.email);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <header className="bg-[#0D1821] text-[#EFF1F3] shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <Link
            href="/products"
            className="text-2xl font-bold hover:text-[#AD8A64] transition-colors"
          >
            Product Manager
          </Link>

          <div className="flex items-center space-x-6">
            <nav className="flex space-x-4">
              <Link
                href="/products"
                className="hover:text-[#AD8A64] transition-colors font-medium"
              >
                Products
              </Link>
              <Link
                href="/products/create"
                className="hover:text-[#AD8A64] transition-colors font-medium"
              >
                Add Product
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-[#EFF1F3]/80">
                Welcome, {email}
              </span>
              <button
                onClick={handleLogout}
                className="bg-[#A44A3F] hover:bg-[#8a3a30] text-white px-4 py-2 rounded-lg transition-colors font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
