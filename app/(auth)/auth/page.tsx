"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronsLeft } from "lucide-react";



export default function AuthPage() {
  const [signIn, setsignUp] = useState(true);
  const router = useRouter();

  const ToogleForm = () => { 
  setsignUp((prev) => !prev);
 };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 shadow-md">
      <div className="w-full max-w-md space-y-6 shadow-md p-4 rounded-sm">
        <div className=" cursor-pointer mt-1.5" onClick={() => router.push('/')}>
          <ChevronsLeft className="text-gray-500 border-2 rounded-full w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold text-black">{
            signIn ? "Welcome back" : "Create an account"
            }</h1>
          <p className="text-gray-500">
           {
            signIn ? " Glad to see you again 👋 Login to your account below" : "Enter your email and password to create an account"
           }
          </p>
        </div>
        <Button
          variant="outline"
          className="w-full flex items-center justify-center gap-2 "
        >
          <Image src="/google.svg" alt="Google logo" width={20} height={20} />
          <span className="font-medium">Continue with Google</span>
        </Button>

        <div className="flex items-center gap-2">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-sm text-gray-400">OR</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-500">Email</label>
            <Input type="email" placeholder="Enter email..." required />
          </div>

          <div>
            <label className="text-sm text-gray-500">Password</label>
            <Input type="password" placeholder="Enter password..." required />
          </div>
        </div>

        <Button className="w-full text-lg bg-blue-500 py-5 hover:bg-blue-800 hoverEffect">{
          signIn ? "Login" : "Sign Up"
          }</Button>

          { 
          signIn ? (<p className="text-center text-sm text-gray-500">"Don’t have an account?{" "}
          <span className="text-blue-500 hover:underline cursor-pointer" onClick={ToogleForm}>
            Sign up for free
          </span></p>) : (<p className="text-center text-sm text-gray-500">"Already have an account?{" "}
          <span className="text-blue-500 hover:underline cursor-pointer" onClick={ToogleForm}>
            Login
          </span></p>) }
      </div>
    </div>
  );
}