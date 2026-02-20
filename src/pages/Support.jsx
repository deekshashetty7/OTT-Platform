import { HiSupport } from 'react-icons/hi';

export default function Support() {
  return (
    <section className="py-12">
      <h1 className="mb-2 flex items-center gap-2 text-2xl font-bold text-white">
        <HiSupport className="h-8 w-8 text-cinematic-accent" />
        Support
      </h1>
      <p className="text-gray-400">Help and contact options.</p>
    </section>
  );
}
