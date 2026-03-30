import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full backdrop-blur-md bg-white/70 z-50 border-b">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        
        <h1 className="font-bold text-xl">CORESPAN</h1>

        <nav className="space-x-8">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
		  <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
		  
        </nav>

      </div>
    </header>
  );
}