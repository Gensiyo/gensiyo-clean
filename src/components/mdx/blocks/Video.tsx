export default function Video({ src, title }: { src: string; title?: string }) {
  return (
    <div className="my-6 aspect-video overflow-hidden rounded-xl border dark:border-slate-700">
      <iframe className="h-full w-full" src={src} title={title || "video"} allowFullScreen />
    </div>
  );
}

