import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — CLBGE, Géomètre-Expert en Guadeloupe",
  description:
    "Mentions légales du site du Cabinet Laurent Bazile Géomètre-Expert : éditeur, directeur de la publication, profession réglementée et hébergeur.",
  openGraph: {
    title: "Mentions légales — CLBGE",
    description: "Mentions légales du site du Cabinet Laurent Bazile Géomètre-Expert.",
    type: "website",
  },
};

const linkClassName = "text-primary underline-offset-4 hover:underline";

export default function MentionsLegales() {
  return (
    <section className="bg-background py-12 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4">Mentions légales</h1>
          <div className="mx-auto h-0.5 w-12 bg-primary" />
        </div>

        <div className="space-y-10 [&_h2]:mb-4 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:text-muted-foreground [&_p+p]:mt-3">
          <div>
            <h2>Éditeur du site</h2>
            <p>
              Cabinet Laurent BAZILE Géomètre-Expert
              <br />
              Société d&apos;exercice libéral par actions simplifiée unipersonnelle (SELASU) au
              capital de 1 000 €
              <br />
              RCS Pointe-à-Pitre 103 686 531
              <br />
              SIRET : 103 686 531 00015
              <br />
              TVA intracommunautaire : FR05 103 686 531
            </p>
            <p>
              Siège social : 17, rue Amédée FENGAROL, Lotissement Vince Arnouville, 97170
              PETIT-BOURG
              <br />
              Téléphone :{" "}
              <a href="tel:+590590263590" className={linkClassName}>
                0590 26 35 90
              </a>
              <br />
              E-mail :{" "}
              <a href="mailto:contact@clbge.com" className={linkClassName}>
                contact@clbge.com
              </a>
            </p>
          </div>

          <div>
            <h2>Directeur de la publication</h2>
            <p>Laurent BAZILE, président.</p>
          </div>

          <div>
            <h2>Profession réglementée</h2>
            <p>
              Titre professionnel : géomètre-expert, délivré en France.
              <br />
              Inscrit au tableau de l&apos;Ordre des géomètres-experts sous le numéro 07178.
            </p>
            <p>
              La profession est régie par la loi n° 46-942 du 7 mai 1946 instituant l&apos;Ordre
              des géomètres-experts et par le décret n° 96-478 du 31 mai 1996 portant règlement de
              la profession de géomètre-expert et code des devoirs professionnels. Ces textes sont
              consultables sur{" "}
              <a
                href="https://www.legifrance.gouv.fr"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClassName}
              >
                legifrance.gouv.fr
              </a>
              .
            </p>
          </div>

          <div>
            <h2>Hébergeur</h2>
            <p>
              Vercel Inc.
              <br />
              440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis
              <br />
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClassName}
              >
                vercel.com
              </a>
            </p>
          </div>

          <div>
            <h2>Création du site</h2>
            <p>
              Site réalisé par{" "}
              <a
                href="https://www.appvise-consulting.com"
                target="_blank"
                rel="noopener"
                className={linkClassName}
              >
                Appvise Consulting
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
