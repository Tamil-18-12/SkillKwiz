import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 pt-[96px] pb-16 text-center bg-[#f5f9ff]">
      <h1 className="text-6xl font-extrabold text-[#00418d] mb-2">404</h1>
      <h2 className="text-2xl font-bold text-[#042578] mb-3">
        Page Not Found
      </h2>
      <p className="text-sm sm:text-base text-gray-600 max-w-md mb-6">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="rounded-full bg-[#f73e5d] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#e12e4c] transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
