import Image from "next/image";
function FeatureCard({
  image,
  title,
  desc,
  alt,
}: {
  image: string;
  title: string;
  desc: string;
  alt: string;
}) {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center py-12">
      <Image
        src={image}
        alt={alt}
        width={600}
        height={400}
        className="rounded-lg shadow-md mx-auto"
      />
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-4">
          {title}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">{desc}</p>
      </div>
    </div>
  );
}

