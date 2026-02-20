import { HiHeart } from 'react-icons/hi';

export default function Favorites() {
  return (
    <section className="py-12">
      <h1 className="mb-2 flex items-center gap-2 text-2xl font-bold text-white">
        <HiHeart className="h-8 w-8 text-cinematic-accent" />
        Favorites
      </h1>
      <p className="text-gray-400">Your saved titles will appear here.</p>
    </section>
  );
}
