// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Full-width Header */}
      <header className="w-full bg-blue-600 text-white flex items-center justify-center relative px-10 py-6 shadow-md">
        {/* Centered Name */}
        <h1 className="text-3xl font-bold text-center">Tipu Bhai</h1>

        {/* Picture on the right */}
        <div className="absolute left-10">
          <Image
            src="/myphoto.jpg"   // ✅ must be inside /public folder
            alt="Tipu Bhai"
            width={100}
            height={100}
            className="rounded-full border-2 border-white"
          />
        </div>
      </header>

      {/* About JavaScript */}
      <section className="p-10 text-center">
        <h2 className="text-2xl font-semibold mb-4">Bhai</h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
          My younger brother Ali Ahmad but nick name tipu. “Tipu Bhai is an inspiring personality, known for his dedication, leadership, and positive influence on everyone around him.”
        </p>
      </section>
    </main>
  );
}
