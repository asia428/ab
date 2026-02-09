import Link from "next/link";

const Header = () => {
  return (
    <header className="bg-green-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        
        <h1 className="text-xl font-bold">
          Medical Store
        </h1>

        <nav className="space-x-6">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
        </nav>

      </div>
    </header>
  );
};

export default Header;
