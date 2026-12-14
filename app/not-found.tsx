import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <main className="min-h-[70vh] flex-1 flex items-center justify-center px-6 py-24 bg-white">
      <div className="text-center max-w-xl mx-auto">
        <p className="text-7xl md:text-8xl font-serif font-bold text-amber-600/90">
          404
        </p>
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#991B1B] mt-3">
          PÁGINA NO ENCONTRADA · PAGE NOT FOUND
        </p>
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#0F1A2E] mt-2">
          Iglesia Cristiana del Dios Vivo
        </h1>
        <p className="text-stone-600 max-w-md mx-auto mt-4">
          El enlace que buscas pudo haber cambiado o ya no existe. Selecciona tu
          idioma para continuar. / The link you followed may have moved or no
          longer exists.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/es"
            className="w-full sm:w-auto bg-[#991B1B] hover:bg-[#7F1D1D] text-white px-7 py-3.5 rounded text-xs font-semibold tracking-wider uppercase transition-colors"
          >
            Ir a Inicio (Español)
          </Link>
          <Link
            href="/en"
            className="w-full sm:w-auto border border-stone-300 hover:border-[#0F1A2E] text-[#0F1A2E] px-7 py-3.5 rounded text-xs font-semibold tracking-wider uppercase transition-colors"
          >
            Go to Home (English)
          </Link>
        </div>
      </div>
    </main>
  );
}
