import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function MirrorOverview() {
  const variants = [
    { slug: 'alpha', title: 'Mirror Alpha', desc: '10 questions, quick insights.' },
    { slug: 'beta', title: 'Mirror Beta', desc: 'Extended diagnostics with tracking.' },
    { slug: 'pro', title: 'Mirror Pro', desc: 'Professional-grade assessment.' },
    { slug: 'enterprise', title: 'Mirror Enterprise', desc: 'Multi-user governance.' },
  ];

  return (
    <>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Gen-Cog Mirror Overview</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {variants.map((v) => (
            <div key={v.slug} className="border rounded-xl p-6 bg-white shadow hover:shadow-md">
              <h2 className="text-xl font-bold">{v.title}</h2>
              <p className="mt-2 text-gray-600">{v.desc}</p>
              <Link
                href={`/products/mirror/${v.slug}`}
                className="mt-4 inline-block px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                Start {v.title}
              </Link>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

