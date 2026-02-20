import { HiFire } from 'react-icons/hi';

export default function Trending() {
  return (
    <section className="py-12">
      <h1 className="mb-2 flex items-center gap-2 text-2xl font-bold text-white">
        <HiFire className="h-8 w-8 text-cinematic-accent" />
        Trending
      </h1>
      <p className="text-gray-400">What’s popular right now.</p>
    </section>
  );
}
