import Image from "next/image";

export default function AuthLayout({ children }) {
  return (
    <main className="bg-[#ebebde] flex-1 flex flex-col justify-center items-center gap-10">
      <Image
        src="/logo.svg"
        width={824}
        height={179}
        alt="logo"
        className="h-auto w-80"
      />
      {children}
    </main>
  );
}
