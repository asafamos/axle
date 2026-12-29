import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA en España — Ley 11/2023 y UNE-EN 301 549 para desarrolladores",
  description:
    "España transpone la EAA mediante la Ley 11/2023 (aplicable desde el 28 de junio de 2025). Sanciones según la legislación sectorial y, supletoriamente, multas de hasta 1.000.000 €. Guía técnica para integrar la accesibilidad en tu pipeline CI.",
  keywords: [
    "EAA España",
    "Ley 11/2023",
    "accesibilidad web España",
    "UNE-EN 301 549",
    "Real Decreto 1112/2018",
    "declaración de accesibilidad España",
    "WCAG 2.1 España",
    "axle",
  ],
  openGraph: {
    title: "EAA en España — guía para desarrolladores",
    description:
      "Qué exige la ley, a quién aplica, sanciones, y cómo integrar la accesibilidad en el CI antes de una auditoría.",
    type: "article",
    locale: "es_ES",
  },
  alternates: { canonical: "/guides/eaa-spain" },
};

export default function SpainPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          España · Guía de conformidad
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA en España — Ley 11/2023 para desarrolladores
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          España transpuso la Directiva (UE) 2019/882 mediante la{" "}
          <strong>Ley 11/2023, de 8 de mayo</strong>, de transposición de directivas de la
          Unión Europea en materia de accesibilidad. Entró plenamente en vigor el{" "}
          <strong>28 de junio de 2025</strong>. Las sanciones se rigen por la legislación
          sectorial y, en lo no previsto, por el Real Decreto Legislativo 1/2013, cuyas multas
          llegan hasta <strong>1.000.000 €</strong>.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Índice
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Marco legal</a></li>
            <li><a className="hover:underline" href="#who">A quién se aplica</a></li>
            <li><a className="hover:underline" href="#technical">Requisitos técnicos — UNE-EN 301 549</a></li>
            <li><a className="hover:underline" href="#penalties">Régimen sancionador</a></li>
            <li><a className="hover:underline" href="#monitoring">Autoridades y reclamaciones</a></li>
            <li><a className="hover:underline" href="#declaration">Información de accesibilidad</a></li>
            <li><a className="hover:underline" href="#how">Cómo cumplir — enfoque CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Marco legal</h2>
          <p className="mt-3 text-slate-700">
            La base normativa española combina tres textos:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Real Decreto 1112/2018</strong> — accesibilidad de sitios web y
              aplicaciones del sector público (transposición de la Directiva 2016/2102).
            </li>
            <li>
              <strong>Ley 11/2023</strong> (&quot;Ley EAA&quot;) — transposición de la EAA,
              extiende obligaciones al sector privado desde el 28 junio 2025.
            </li>
            <li>
              <strong>UNE-EN 301 549</strong> — norma técnica de referencia, que incorpora WCAG
              2.1 nivel AA para contenido web.
            </li>
          </ul>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">A quién se aplica</h2>
          <p className="mt-3 text-slate-700">Servicios digitales al consumo cubiertos:</p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Comercio electrónico, mercados y plataformas de reserva.</li>
            <li>Servicios bancarios y financieros al consumo.</li>
            <li>Libros electrónicos y lectores.</li>
            <li>Servicios de comunicaciones electrónicas al consumo.</li>
            <li>Billetaje y servicios de transporte de pasajeros.</li>
            <li>Equipos y terminales de hardware informático al consumo.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Exención de microempresas:</strong> menos de 10 empleados y volumen de
            negocio anual hasta 2 M€ quedan exentas de obligaciones para servicios (no para
            productos).
          </p>
          <p className="mt-3 text-slate-700">
            <strong>Alcance extraterritorial:</strong> cualquier operador — español o no —
            que ofrezca servicios a consumidores en España está dentro del ámbito.
          </p>
        </section>

        <section id="technical" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Requisitos técnicos — UNE-EN 301 549
          </h2>
          <p className="mt-3 text-slate-700">
            La referencia técnica habitual es UNE-EN 301 549 v3.2.1, que incluye WCAG 2.1 AA para
            contenido web (a noviembre de 2026 aún no citada como norma armonizada para la EAA):
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Perceptible</strong> — alternativas de texto, subtítulos, contraste 4,5:1.</li>
            <li><strong>Operable</strong> — navegación completa por teclado, sin trampas de teclado, sin parpadeos superiores a 3 Hz.</li>
            <li><strong>Comprensible</strong> — idioma declarado (<code>&lt;html lang=&quot;es&quot;&gt;</code>), navegación consistente, mensajes de error claros.</li>
            <li><strong>Robusto</strong> — HTML válido, ARIA coherente con el DOM, compatibilidad con lectores de pantalla.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            UNE-EN 301 549 cubre además apps móviles nativas y software de creación — relevante
            si distribuyes una app complementaria al sitio web.
          </p>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Régimen sancionador</h2>
          <p className="mt-3 text-slate-700">
            La Ley 11/2023 (art. 30) remite a la legislación sectorial. En lo no previsto se aplica el Real Decreto Legislativo 1/2013:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Infracciones leves</strong> — multa hasta 30.000 €.</li>
            <li><strong>Infracciones graves</strong> — multa de hasta 90.000 €.</li>
            <li><strong>Infracciones muy graves</strong> — multa de hasta 1.000.000 €. El número de personas afectadas y la reincidencia sirven para graduar la sanción.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Los consumidores, las asociaciones y las entidades del sector de la discapacidad con
            interés legítimo pueden acudir a la vía administrativa y judicial para exigir el
            cumplimiento (art. 29 de la Ley 11/2023).
          </p>
        </section>

        <section id="monitoring" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Autoridades y reclamaciones
          </h2>
          <p className="mt-3 text-slate-700">
            La vigilancia corresponde a las autoridades que determine cada comunidad autónoma (y
            Ceuta y Melilla), según el art. 27 de la Ley 11/2023. Además:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>La <strong>Unidad técnica de apoyo y coordinación</strong> (Real Decreto 143/2026) coordina a las autoridades y ejerce como tal donde no se haya designado ninguna.</li>
            <li>Las <strong>autoridades autonómicas</strong> (Generalitat, Junta, Govern, etc.) tienen competencias en su territorio.</li>
            <li>La Unidad técnica es punto de contacto para la ciudadanía y facilita medios para presentar denuncias y reclamaciones.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            El Observatorio de Accesibilidad Web se ocupa de los portales de la Administración.
          </p>
        </section>

        <section id="declaration" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Información de accesibilidad
          </h2>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>La Ley 11/2023 (art. 13) exige incluir en las condiciones generales, o documento equivalente, cómo cumple el servicio los requisitos de accesibilidad.</li>
            <li>La información debe estar a disposición del público en formato escrito y oral, de forma accesible para las personas con discapacidad.</li>
            <li>La &quot;declaración de accesibilidad&quot; del Real Decreto 1112/2018 es una obligación del sector público.</li>
          </ol>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Cómo cumplir — enfoque CI-first
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Escaneo de línea base</strong> — axe-core 4.11 sobre home + rutas críticas.</li>
            <li><strong>Correcciones en el código fuente</strong> — plantillas, no widget de overlay.</li>
            <li><strong>Integración CI</strong> — bloquear PR con regresiones &quot;critical&quot; o &quot;serious&quot;.</li>
            <li><strong>Auditoría humana anual</strong> — axe-core detecta ~57% de los problemas de accesibilidad en volumen (estudio de Deque, 2021); lo demás (carga cognitiva, flujo con lector de pantalla) requiere persona.</li>
            <li><strong>Publicar la información de accesibilidad</strong> — en las condiciones generales o documento equivalente.</li>
            <li><strong>Trazabilidad</strong> — conserva los informes CI para documentar la conformidad ante la autoridad de vigilancia.</li>
          </ol>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci"
              target="_blank"
              rel="noopener"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Instalar la GitHub Action →
            </a>
            <Link
              href="/guides/eaa-2025"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              ← Visión EAA europea
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Aviso:</strong> esta guía se dirige a equipos técnicos. No constituye
            asesoramiento jurídico. Para una evaluación concreta bajo la Ley 11/2023, consulte
            a un abogado colegiado en España. Los máximos citados son los legales; la sanción
            efectiva depende del caso concreto.
          </p>
          <p className="mt-3">
            Actualizado: 7 de diciembre de 2026. Revisado cuando las normas evolucionan.
            Correcciones fácticas bienvenidas:{" "}
            <a className="underline" href="mailto:info@axlescan.com">
              info@axlescan.com
            </a>
            .
          </p>
        </footer>
      </article>
    </main>
  );
}
