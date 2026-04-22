import Image from "next/image";
import Logo from "@/assets/logo-white.svg";
import { ModeToggle } from "./theme-toggle";

export default function AppSidebar() {
  return (
    <>
      <aside
        aria-label="Main navigation"
        className="hidden md:flex sticky top-0 z-51 h-screen bg-[#373B53] w-25 flex-col items-center justify-between pb-8 rounded-e-4xl"
      >
        <figure className="h-25 bg-brand-1 w-full flex justify-center items-center rounded-e-4xl relative">
          <Image
            src={Logo}
            width={40}
            height={40}
            alt="logo"
            className="z-10"
          />
          <div className="w-25 h-12.5 bg-brand-2 absolute bottom-0 rounded-ss-4xl rounded-ee-4xl" />
        </figure>
        <div className="w-full flex flex-col items-center gap-6">
          <ModeToggle />
          <hr className="h-0 border-t border-[#494E6E] w-full" />
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-full bg-cyan-500 text-black flex text-center items-center justify-between"
          />
        </div>
      </aside>

      <aside
        aria-label="Main navigation"
        className="md:hidden sticky top-0 z-51 h-20 w-full bg-[#373B53] flex items-center justify-between pr-8"
      >
        <figure className="h-20 min-w-20 bg-brand-1 flex justify-center items-center rounded-e-4xl relative">
          <Image
            src={Logo}
            width={32}
            height={32}
            alt="logo"
            className="z-10"
          />
          <div className="w-20 h-10 bg-brand-2 absolute bottom-0 rounded-ss-4xl rounded-ee-4xl" />
        </figure>
        <div className="flex items-center gap-6">
          <ModeToggle />
          <hr className="w-0 border-r border-[#494E6E] h-20" />
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-full bg-cyan-500 text-black flex text-center items-center justify-between"
          />
        </div>
      </aside>
    </>
  );
}
