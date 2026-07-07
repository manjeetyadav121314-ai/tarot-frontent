"use client";
import axios from "axios";
import React from "react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    try {
      const res = await axios.post("http://localhost:1200/v1/register", {
        name: form.get("name"),
        number: form.get("number"),
        email: form.get("email"),
      });

     

      if (res.data.success) {
         toast.success(res.data.message || "Registration successful");
        //router.push("/success");
      }
    } catch (error: any) {
        toast.error(error.response?.data?.message || "Something went wrong !!")
      // alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (<>
    <Toaster position="top-center"/>
    <div className="min-h-screen bg-[#2b0703] flex items-center justify-center px-4">
      <div className="w-full  max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl ">
        <div className="bg-[#e8ddcc] px-6 py-4">
          <h2 className="text-3xl font-bold text-[#2b0905]">
            Personal Information
          </h2>
        </div>

        <form onSubmit={handleRegister} className="px-6 py-4">
          <label className="text-md font-semibold text-[#2b0905]">
            Full Name *
          </label>
          <input
            name="name"
            type="text"
            placeholder="Enter your full name"
            className="mt-1 mb-1 w-full border rounded-xl px-6 py-2 outline-none text-md"
          />

          <label className="text-md font-semibold text-[#2b0905]">
            Mobile Number *
          </label>
          <div className="mt-1 mb-1 flex border rounded-xl overflow-hidden">
            <span className="px-2 py-2 bg-[#f7f3ef] font-semibold text-md">+91</span>
            <input
              name="number"
              type="tel"
              placeholder="10-digit number"
              className="w-full px-1 py-1 outline-none text-md]"
            />
          </div>

          <label className="text-md font-semibold text-[#2b0905]">
            Email ID *
          </label>
          <input
            name="email"
            type="email"
            placeholder="your@email.com"
            className="mt-1 mb-3 w-full border rounded-xl px-6 py-2 outline-none text-md"
          />

          <p className="text-center text-green-700 text-lg font-semibold mb-3">
            {"✅"} Registration is 100% Free
          </p>

          <button
            type="submit"
            className="w-full bg-[#250500] text-lg m-2 text-white py-2 rounded-3xl font-bold"
          >
            🔒 Register Now– Free
          </button>
        </form>
      </div>
    </div>
    </>
  );
}
