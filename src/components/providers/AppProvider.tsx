"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import Header from "@/components/layout/Header";
import { loginSuccess } from "@/lib/store/authSlice";

export default function AppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  useEffect(() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");
    if (token && email) {
      dispatch(loginSuccess({ token, email }));
    }
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#EFF1F3]">
      {isAuthenticated && <Header />}
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
