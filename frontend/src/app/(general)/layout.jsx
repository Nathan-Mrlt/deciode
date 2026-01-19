import Image from "next/image";
import Link from "next/link";

import { UserMenu } from "./components/UserMenu";

export default function GeneralLayout({ children }) {
  return (
    <>
      <header className="w-full h-14 py-2 px-4 flex justify-between items-center bg-[#ebebde] shadow-sm">
        <Link href={"/"} className="h-full">
          <Image
            src="/logo.svg"
            width={824}
            height={179}
            alt="logo"
            className="h-full w-auto"
            priority
          />
        </Link>
        <UserMenu />
      </header>
      {children}
    </>
  );
}
