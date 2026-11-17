import { EnquiryForm } from "@/components/EnquiryForm";
import { Hero } from "@/components/Hero";
import { Personalise } from "@/components/Personalise";
import { occasions, steps } from "@/lib/content";

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20">
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-ivoire"
        >
          <a href="#" className="font-script text-3xl text-laiton-clair">
            Maison Fayla
          </a>
          <a
            href="#demande"
            className="text-sm tracking-wide uppercase underline-offset-8 hover:underline"
          >
            Demander un devis
          </a>
        </nav>
      </header>

      <main id="contenu">
        <Hero />

        <section
          aria-labelledby="occasions"
          className="bg-travertine px-5 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="occasions"
              className="max-w-xl font-display text-4xl text-cassis md:text-5xl"
            >
              Un parfum pour chaque occasion
            </h2>
            <ul className="mt-14 grid gap-px bg-cassis/20 md:grid-cols-3">
              {occasions.map((o) => (
                <li key={o.id} className="bg-travertine p-8 md:p-10">
                  <h3 className="font-script text-4xl text-cassis">
                    {o.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="perso" className="bg-ivoire px-5 py-24">
          <div className="mx-auto max-w-6xl">
            <h2
              id="perso"
              className="mb-14 max-w-xl font-display text-4xl text-cassis md:text-5xl"
            >
              Votre nom sur le flacon
            </h2>
            <Personalise />
          </div>
        </section>

        <section
          aria-labelledby="deroule"
          className="bg-cassis px-5 py-24 text-ivoire"
        >
          <div className="mx-auto max-w-6xl">
            <h2 id="deroule" className="font-display text-4xl md:text-5xl">
              Comment ça se passe
            </h2>
            <ol className="mt-14 grid gap-10 md:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-laiton pt-5">
                  <span className="sr-only">Étape {i + 1} : </span>
                  <h3 className="font-display text-2xl text-laiton-clair">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-ivoire/85">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="demande"
          aria-labelledby="titre-demande"
          className="relative bg-cassis-deep px-5 py-24 text-ivoire"
        >
          <div className="mx-auto max-w-4xl">
            <h2
              id="titre-demande"
              className="mb-12 font-display text-4xl md:text-5xl"
            >
              Parlons de votre événement
            </h2>
            <EnquiryForm />
          </div>
        </section>
      </main>

      <footer className="bg-encre px-5 py-10 text-center text-sm text-ivoire/80">
        <p className="font-script text-2xl text-laiton-clair">Maison Fayla</p>
        <p className="mt-2">
          Parfums événementiels · Belgique · Mariages, événements, gifting
        </p>
      </footer>
    </>
  );
}
