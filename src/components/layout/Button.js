import Link from "next/link";

export default function Button({ href, children, variant = "primary" }) {
  const base =
    "w-full sm:w-auto text-center px-5 py-3 rounded-xl font-semibold transition";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "border border-blue-700 text-blue-700 hover:bg-blue-50",
    success: "bg-green-600 text-white hover:bg-green-700",
    warning: "bg-yellow-400 text-blue-900 hover:bg-yellow-300",
    accent: "bg-cyan-500 text-white hover:bg-cyan-600",
    outline: "border border-gray-300 text-gray-100 hover:bg-gray-800",
  };
  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </Link>
  );
}

