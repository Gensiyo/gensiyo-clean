// src/pages/mirror/path.tsx
import Head from "next/head";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import TierRoadmap from "@/components/mirror/TierRoadmap";

export default function MirrorPathPage() {
  return (
    <>
      <Head>
        <title>Mirror Path | Gensiyo</title>
        <meta name="description" content="From awareness to enterprise cognition. The Mirror product progression." />
      </Head>
      <section className="bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <TierRoadmap />
        </div>
      </section>
    </>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["mirror", "common"])),
    },
  };
}

