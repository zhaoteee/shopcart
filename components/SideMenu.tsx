"use client";
import Logo from "@/components/Logo";
import SocailMedia from "@/components/SocailMedia";
import { headerData } from "@/constants/data";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC } from "react";

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideMenu: FC<SideMenuProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  return (
    <div
      className={`fixed inset-y-0 h-screen left-0 z-50 w-full bg-black/50 text-white/80 shadow-xl ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } hoverEffect`}
    >
      <div
        className="min-w-72 max-w-96 bg-black h-screen p-10 border-r border-r-shop_light_green
       flex flex-col gap-6"
      >
        <div className="flex items-center justify-between">
          <Logo className="text-white" spanCls="group-hover:text-white" />
          <button
            onClick={onClose}
            className="hover:text-shop_light_green hoverEffect"
          >
            <X />
          </button>
        </div>
        <div className="flex flex-col space-y-3.5 font-semibold tracking-wide">
          {headerData.map((item) => (
            <Link
              className={`hover:text-shop_light_green hoverEffect ${
                pathname === item.href && "text-white"
              }`}
              href={item.href}
              key={item.title}
            >
              {item.title}
            </Link>
          ))}
        </div>
        <SocailMedia />
      </div>
    </div>
  );
};
export default SideMenu;
