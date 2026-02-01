import Image from "next/image";

type FeatureCardProps = {
  image: string;
  title: string;
  desc: string;
  alt: string;
};

export default function FeatureCard({ image, title, desc, alt }: FeatureCardProps) {
  return (
    <div className="grid items-center gap-8 py-12 md:grid-cols-2">
      <Image
        src={image}
        alt={alt}
        width={600}
        height={400}
        className="mx-auto rounded-lg shadow-md"
      />
      <div>
        <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-gray-50">
          {title}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">{desc}</p>
      </div>
    </div>
  );
}

