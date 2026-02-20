import { HiCog } from 'react-icons/hi';

export default function Settings() {
  return (
    <section className="py-12">
      <h1 className="mb-2 flex items-center gap-2 text-2xl font-bold text-white">
        <HiCog className="h-8 w-8 text-cinematic-accent" />
        Settings
      </h1>
      <p className="text-gray-400">Account and playback preferences.</p>
    </section>
  );
}
