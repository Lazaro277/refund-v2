import { Outlet } from "react-router";

import logoSvg from "../assets/logo.svg";

export function AuthLayout() {
  return (
    <div className="w-screen h-screen bg-gray-400 flex flex-col justify-center items-center p-2 min-[400px]:p-8">
      <main className="bg-gray-500 p-8 rounded-md flex items-center flex-col w-full max-w-115.5">
        <img src={logoSvg} alt="Logo" className="my-8" />

        <Outlet></Outlet>
      </main>
    </div>
  );
}
