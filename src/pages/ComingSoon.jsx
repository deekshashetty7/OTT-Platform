import { HiClock } from 'react-icons/hi';

export default function ComingSoon() {
  return (
    <section className="py-12">
      <h1 className="mb-2 flex items-center gap-2 text-2xl font-bold text-white">
        <HiClock className="h-8 w-8 text-cinematic-accent" />
        Coming Soon
      </h1>
      <p className="text-gray-400">New releases and upcoming titles.</p>
    </section>
  );
}
