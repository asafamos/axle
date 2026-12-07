import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "RGAA et EAA 2025 — guide pratique pour développeurs en France",
  description:
    "La France transpose l'EAA via la loi du 9 mars 2023 (code de la consommation). Amende jusqu'à 7 500 € par contravention pour une entreprise. Guide technique pour intégrer l'accessibilité en CI.",
  keywords: [
    "RGAA",
    "RGAA 4",
    "EAA France",
    "accessibilité numérique France",
    "loi accessibilité 2023",
    "schéma pluriannuel accessibilité",
    "WCAG 2.1 France",
    "axle",
  ],
  openGraph: {
    title: "RGAA & EAA — guide pour développeurs en France",
    description:
      "Ce que la loi française exige, à qui elle s'applique, le barème des sanctions, et comment intégrer l'accessibilité au pipeline CI.",
    type: "article",
    locale: "fr_FR",
  },
  alternates: { canonical: "/guides/eaa-france" },
};

export default function FrancePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          France · Guide de conformité RGAA / EAA
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          RGAA et EAA 2025 — guide pour développeurs (France)
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          La France a transposé l&apos;EAA via la <strong>Loi n° 2023-171 du 9 mars 2023</strong>{" "}
          (article L. 412-13 du code de la consommation, décret n° 2023-931). Le non-respect est
          une contravention de 5e classe : jusqu&apos;à <strong>7 500 € pour une personne morale</strong>{" "}
          (15 000 € en récidive). Si vous fournissez un service visé à des consommateurs en
          France, cela vous concerne, que votre société soit française ou non (hors
          microentreprises de services).
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Sommaire
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Le cadre légal en clair</a></li>
            <li><a className="hover:underline" href="#who">À qui la loi s&apos;applique</a></li>
            <li><a className="hover:underline" href="#rgaa">Exigences techniques du RGAA 4.1.2</a></li>
            <li><a className="hover:underline" href="#penalties">Sanctions et procédures</a></li>
            <li><a className="hover:underline" href="#arcom">Rôle de l&apos;Arcom et de la DINUM</a></li>
            <li><a className="hover:underline" href="#declaration">Déclaration d&apos;accessibilité — contenu obligatoire</a></li>
            <li><a className="hover:underline" href="#how">Mise en conformité — approche CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Le cadre légal en clair</h2>
          <p className="mt-3 text-slate-700">
            Trois textes cohabitent en France :
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>L&apos;article 47 de la loi n° 2005-102</strong> — obligation historique
              d&apos;accessibilité pour le secteur public et les entreprises dont le chiffre d&apos;affaires en France dépasse 250 M€ ; c&apos;est le régime du RGAA.
            </li>
            <li>
              <strong>La Loi n° 2023-171 du 9 mars 2023</strong> — transposition de l&apos;EAA pour le
              secteur privé, applicable depuis le <strong>28 juin 2025</strong>.
            </li>
            <li>
              <strong>Le RGAA 4.1.2</strong> (référentiel publié par la DINUM) — le document
              technique qui opérationnalise WCAG 2.1 AA pour le contexte français, avec
              106 critères et méthodologie de test.
            </li>
          </ul>
          <p className="mt-3 text-slate-700">
            La déclaration RGAA indique le pourcentage de critères respectés :
            « partiellement conforme » à partir de 50 %, « totalement conforme » lorsque tous
            les critères le sont.
          </p>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">À qui la loi s&apos;applique</h2>
          <p className="mt-3 text-slate-700">
            L&apos;EAA français couvre les services fournis à des consommateurs situés en France :
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce et plateformes de réservation.</li>
            <li>Services bancaires et financiers grand public.</li>
            <li>Livres numériques et liseuses.</li>
            <li>Communications électroniques (messagerie, téléphonie IP).</li>
            <li>Billetterie et services d&apos;information des transports.</li>
            <li>Matériel informatique grand public et systèmes d&apos;exploitation.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Exemption micro-entreprise :</strong> moins de 10 salariés et chiffre
            d&apos;affaires annuel ou total du bilan n&apos;excédant pas 2 M€. L&apos;exemption ne s&apos;applique pas aux
            fabricants de produits.
          </p>
          <p className="mt-3 text-slate-700">
            <strong>Effet extraterritorial :</strong> toute entreprise — française ou étrangère —
            qui fournit un service visé à des consommateurs en France est concernée (hors microentreprises).
          </p>
        </section>

        <section id="rgaa" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Exigences techniques du RGAA 4.1.2
          </h2>
          <p className="mt-3 text-slate-700">
            Pour les entités soumises à l&apos;article 47 de la loi de 2005, le RGAA compte 106 critères regroupés en 13 thématiques ; le régime EAA du code de la consommation ne le cite pas. Les blocs de contrôle
            critiques :
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Images</strong> — alternatives textuelles sur toutes les images porteuses d&apos;information ; <code>alt=&quot;&quot;</code> sur les images décoratives.</li>
            <li><strong>Cadres</strong> — chaque <code>&lt;iframe&gt;</code> dispose d&apos;un titre pertinent.</li>
            <li><strong>Couleurs</strong> — contraste 4,5:1 pour le texte courant, 3:1 pour le texte large et les composants d&apos;interface.</li>
            <li><strong>Multimédia</strong> — transcription textuelle pour l&apos;audio, sous-titres synchronisés pour la vidéo.</li>
            <li><strong>Tableaux</strong> — distinction données / mise en forme, en-têtes associés.</li>
            <li><strong>Liens</strong> — intitulés explicites hors contexte (pas de « cliquez ici »).</li>
            <li><strong>Scripts</strong> — fonctionnalité au clavier, pas de piège clavier, ARIA correctement appliqué.</li>
            <li><strong>Éléments obligatoires</strong> — langue du document (<code>&lt;html lang=&quot;fr&quot;&gt;</code>), titre de page unique.</li>
            <li><strong>Structuration de l&apos;information</strong> — hiérarchie de titres cohérente.</li>
            <li><strong>Présentation</strong> — zoom 200 % sans perte d&apos;information.</li>
            <li><strong>Formulaires</strong> — étiquettes associées, messages d&apos;erreur clairs.</li>
            <li><strong>Navigation</strong> — au moins deux systèmes de navigation différents par ensemble de pages (hors cas particuliers).</li>
            <li><strong>Consultation</strong> — temps suffisant, contrôle de l&apos;utilisateur sur les animations.</li>
          </ul>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Sanctions et procédures</h2>
          <p className="mt-3 text-slate-700">
            Le dispositif de sanctions combine plusieurs leviers :
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Services visés par l&apos;EAA</strong> — contravention de 5e classe : jusqu&apos;à{" "}
              <strong>7 500 €</strong> pour une personne morale (1 500 € pour une personne
              physique), <strong>15 000 €</strong> pour une personne morale en récidive.
            </li>
            <li>
              <strong>Régime RGAA (article 47-1 de la loi de 2005)</strong> — l&apos;Arcom peut
              prononcer jusqu&apos;à 50 000 € pour non-respect de l&apos;obligation d&apos;accessibilité et
              25 000 € pour les obligations déclaratives ; une nouvelle sanction est possible si
              le manquement perdure six mois après la première.
            </li>
            <li>
              <strong>Action de groupe</strong> — des associations agréées peuvent agir pour
              faire cesser un manquement et obtenir réparation (loi n° 2025-391, art. 16).
            </li>
            <li>
              <strong>Injonction</strong> — les agents de contrôle peuvent enjoindre au
              professionnel de se conformer dans un délai raisonnable, le cas échéant sous
              astreinte (article L. 521-1 du code de la consommation).
            </li>
          </ul>
        </section>

        <section id="arcom" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Rôle de l&apos;Arcom et de la DINUM</h2>
          <p className="mt-3 text-slate-700">
            La <strong>DINUM</strong> (Direction interministérielle du numérique) édite le RGAA.
            L&apos;<strong>Arcom</strong> (issue de la fusion du CSA et de l&apos;Hadopi) contrôle les
            obligations de l&apos;article 47 ainsi que, au titre de l&apos;EAA, l&apos;accès aux médias
            audiovisuels et les livres numériques. Pour l&apos;EAA, la DGCCRF (Direction générale
            de la concurrence, de la consommation et de la répression des fraudes) contrôle
            notamment le commerce électronique, l&apos;Arcep les communications électroniques, et
            l&apos;ACPR, l&apos;AMF et la Banque de France interviennent sur les services bancaires.
          </p>
        </section>

        <section id="declaration" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Déclaration d&apos;accessibilité — contenu obligatoire
          </h2>
          <p className="mt-3 text-slate-700">
            Cette déclaration concerne les entités soumises à l&apos;article 47 de la loi de 2005. Les
            prestataires de services visés par l&apos;EAA doivent, eux, expliquer dans leurs conditions
            générales ou un document équivalent comment le service satisfait aux exigences
            d&apos;accessibilité, par écrit et oralement, sous une forme accessible.
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>État de conformité : « totalement conforme », « partiellement conforme », « non conforme ».</li>
            <li>Taux de conformité au RGAA 4.1.2 (pourcentage des critères respectés).</li>
            <li>Contenus non accessibles : non-conformités, contenus exemptés, dérogations pour charge disproportionnée (motivées) et alternatives prévues.</li>
            <li>Moyen de contact accessible (adresse électronique ou formulaire).</li>
            <li>Procédure de saisine du Défenseur des droits si le fournisseur ne répond pas.</li>
            <li>Méthodologie d&apos;évaluation (auto-évaluation, audit tiers, ou les deux, avec date).</li>
            <li>Date d&apos;établissement et de dernière mise à jour.</li>
            <li><strong>Schéma pluriannuel de mise en accessibilité</strong> — obligation spécifique : plan d&apos;une durée maximale de trois ans, décliné en plans d&apos;action annuels.</li>
          </ol>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Mise en conformité — approche CI-first
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Audit initial</strong> — un scan axe-core 4.11 sur la home + parcours critiques donne une première liste des problèmes détectables automatiquement.</li>
            <li><strong>Correction à la source</strong> — une surcouche (overlay) ne suffit pas à elle seule à rendre un site conforme.</li>
            <li><strong>Intégration CI</strong> — bloquer les PR qui introduisent des régressions « critical » ou « serious ».</li>
            <li><strong>Audit humain annuel</strong> — axe-core détecte ~57 % des problèmes d&apos;accessibilité en volume (étude de Deque, 2021) ; un auditeur spécialisé pour le reste.</li>
            <li><strong>Publication de la déclaration</strong> — les informations prévues par le code de la consommation (et, si l&apos;article 47 s&apos;applique, la déclaration RGAA et le schéma pluriannuel).</li>
            <li><strong>Traçabilité</strong> — les rapports CI documentent vos corrections.</li>
          </ol>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci"
              target="_blank"
              rel="noopener"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Installer le GitHub Action →
            </a>
            <Link
              href="/guides/eaa-2025"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              ← Vue EAA européenne
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Avertissement :</strong> ce guide s&apos;adresse aux équipes techniques. Il ne
            constitue pas un avis juridique. Pour une évaluation d&apos;exposition précise,
            consultez un avocat inscrit au barreau français. Les montants de sanctions cités
            sont les plafonds légaux ; la sanction effective dépend de la gravité et de la
            récurrence.
          </p>
          <p className="mt-3">
            Mis à jour : 7 décembre 2026. Révisé lorsque les textes évoluent. Corrections
            factuelles bienvenues :{" "}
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
