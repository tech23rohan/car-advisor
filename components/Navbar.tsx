import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-8 py-3">
        <Link href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="PickMyCar" className="h-10" />
        </Link>
        <div className="flex gap-6 text-sm font-medium text-gray-700">
          <Link href="/">Cars</Link>
        </div>
      </nav>
    </header>
  );
}