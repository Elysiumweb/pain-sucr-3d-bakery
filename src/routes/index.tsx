import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Clock, MapPin, Phone, Star } from "lucide-react";
import type { ReactNode } from "react";

import facade from "@/assets/photos/facade.jpg";
import fraisier from "@/assets/photos/fraisier.jpg";
import pain from "@/assets/photos/pain.jpg";
import viennoiseries from "@/assets/photos/viennoiseries.jpg";
import vitrine from "@/assets/photos/vitrine.jpg";
import { Reveal } from "@/components/site/Reveal";
import { SceneMount } from "@/components/site/SceneMount";
import { TiltCard } from "@/components/site/TiltCard";
import { Button } from "@/components/ui/button";
import { awards, hours, reviews, services, shop } from "@/lib/site-content";
import { cn } from "@/lib/utils";

const title = "Pain Sucré — Boulangerie Pâtisserie artisanale à Combs-la-Ville";
const description =
  "Pains au levain naturel, viennoiseries dorées chaque matin et pâtisseries de saison faites maison. 79 rue Sommeville, Combs-la-Ville. Noté 4,7/5 par nos clients.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const showcase = [
  {
    n: "01",
    name: "Les pains",
    text: "Levain naturel et farines de qualité. Campagne, complet, pain au roquefort, baguettes apéro… une vraie croûte qui craque.",
    photo: pain,
    alt: "Pain de campagne fariné à la croûte dorée",
    span: "md:col-span-7",
    ratio: "aspect-[4/5] md:aspect-[7/6]",
  },
  {
    n: "02",
    name: "Les viennoiseries",
    text: "Croissants, pains au chocolat, pains suisses, torsades… dorés chaque matin.",
    photo: viennoiseries,
    alt: "Étal de viennoiseries dorées",
    span: "md:col-span-5",
    ratio: "aspect-[4/5] md:aspect-[5/6]",
  },
  {
    n: "03",
    name: "Les pâtisseries",
    text: "Paris-Brest noisette-praliné, tarte au citron meringuée, fraisiers à la belle saison. Certaines créations sont sans gluten.",
    photo: fraisier,
    alt: "Tarte aux fraises fraîches sur son biscuit rouge",
    pos: "object-[50%_85%]",
    span: "md:col-span-5",
    ratio: "aspect-[4/5] md:aspect-[5/6]",
  },
  {
    n: "04",
    name: "Le déjeuner",
    text: "Sandwichs généreux, paninis, burgers et formules avec viennoiserie ou pâtisserie, à emporter.",
    photo: vitrine,
    alt: "Vitrine de pâtisseries individuelles de la boutique",
    span: "md:col-span-7",
    ratio: "aspect-[4/5] md:aspect-[7/6]",
  },
];

/**
 * Section de la page. Le fond passe SOUS la scène 3D, le contenu AU-DESSUS :
 * le croissant flotte donc entre les deux.
 */
function Stage({
  id,
  bg,
  className,
  children,
}: {
  id: string;
  bg?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} data-stage className={cn("relative", className)}>
      {bg ? <div aria-hidden className={cn("absolute inset-0", bg)} /> : null}
      {children}
    </section>
  );
}

function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5 text-crust", className)} aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-4 fill-current" />
      ))}
    </span>
  );
}

function Index() {
  return (
    <div className="relative">
      <div aria-hidden className="paper-grain" />
      <SceneMount />

      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-8">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-border bg-card/60 py-2 pl-6 pr-2 shadow-soft backdrop-blur-md">
          <a href="#accueil" className="font-script text-3xl leading-none text-primary">
            Pain Sucré
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-foreground/80 md:flex">
            <a href="#maison" className="transition-colors hover:text-berry">
              La maison
            </a>
            <a href="#vitrine" className="transition-colors hover:text-berry">
              La vitrine
            </a>
            <a href="#avis" className="transition-colors hover:text-berry">
              Avis
            </a>
            <a href="#infos" className="transition-colors hover:text-berry">
              Horaires & accès
            </a>
          </div>
          <Button asChild variant="pill" size="lg">
            <a href={shop.mapsHref} target="_blank" rel="noreferrer">
              Itinéraire <ArrowUpRight />
            </a>
          </Button>
        </nav>
      </header>

      <main>
        {/* Accueil */}
        <Stage id="accueil" bg="bg-hero" className="flex min-h-svh flex-col overflow-hidden">
          {/* Le titre reste sous le croissant */}
          <div className="relative flex flex-1 flex-col justify-center px-5 pt-28 md:px-10">
            <p className="eyebrow mb-4 text-crust-deep md:mb-2 md:pl-2">
              Boulangerie · Pâtisserie artisanale
            </p>
            <h1 className="display select-none text-[27vw] text-primary md:text-[19.5vw]">
              <span className="block">Pain</span>
              <span className="block pl-[14vw] italic text-crust-deep md:pl-[30vw]">Sucré</span>
            </h1>
          </div>

          <div className="relative z-20 mx-auto grid w-full max-w-7xl gap-8 px-5 pb-10 md:grid-cols-[1.2fr_1fr] md:items-end md:px-10 md:pb-14">
            <div>
              <p className="max-w-md text-lg leading-relaxed text-foreground/85 md:text-xl">
                Du pain au levain naturel, des viennoiseries dorées chaque matin et des pâtisseries
                de saison, <em className="font-display italic">faits maison</em> au cœur de
                Combs-la-Ville.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="pill" size="xl">
                  <a href="#vitrine">
                    Découvrir la vitrine <ArrowDown />
                  </a>
                </Button>
                <Button asChild variant="pillOutline" size="xl">
                  <a href="#infos">Horaires & accès</a>
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-5 md:justify-end">
              <div className="rounded-3xl border border-border bg-card/70 px-6 py-4 shadow-soft backdrop-blur-md">
                <div className="flex items-baseline gap-2">
                  <span className="display text-5xl text-primary">{shop.rating}</span>
                  <span className="text-sm text-muted-foreground">/ 5</span>
                </div>
                <Stars className="mt-1" />
                <p className="mt-1 text-xs text-muted-foreground">{shop.reviewCount} avis Google</p>
              </div>
              <p className="max-w-[11rem] text-sm leading-snug text-foreground/75">
                <MapPin className="mb-1 size-4 text-berry" />
                {shop.street}
                <br />
                {shop.city}
              </p>
            </div>
          </div>
        </Stage>

        {/* Bandeau défilant */}
        <div className="relative z-20 overflow-hidden border-y border-cocoa-soft bg-cocoa py-5 text-cream">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((half) => (
              <ul key={half} aria-hidden={half === 1} className="flex shrink-0 items-center">
                {awards.map((a) => (
                  <li key={a} className="flex items-center whitespace-nowrap">
                    <span className="font-display text-2xl italic md:text-3xl">{a}</span>
                    <span className="mx-8 text-crust">✦</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* La maison */}
        <Stage id="maison" className="px-5 py-28 md:px-10 md:py-44">
          <div className="relative z-20 mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
            <div className="hidden md:col-span-6 md:block" aria-hidden />
            <div className="md:col-span-6">
              <Reveal>
                <p className="eyebrow text-berry">La maison</p>
                <h2 className="display mt-5 text-5xl text-primary md:text-7xl">
                  Une histoire de <em className="italic text-crust-deep">famille</em>, une signature
                  : le fait-maison.
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/80">
                  Pain Sucré naît en 2019 de l'association d'une sœur et d'un frère, Maryne et
                  Jérémy Leygue : elle, experte du commerce ; lui, pâtissier formé chez Cyril
                  Lignac. En 2022, la maison ouvre ses portes rue Sommeville, à Combs-la-Ville.
                </p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/80">
                  Ici, tout est fabriqué sur place avec des ingrédients de qualité, majoritairement
                  français, et la vitrine change au fil des saisons.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-border pt-8">
                  {[
                    { k: "2019", v: "Naissance de la maison" },
                    { k: "2022", v: "Ouverture à Combs-la-Ville" },
                    { k: "2025", v: "Label Papilles d'Or" },
                  ].map((s) => (
                    <div key={s.k}>
                      <dt className="display text-4xl text-primary md:text-6xl">{s.k}</dt>
                      <dd className="mt-2 text-sm leading-snug text-muted-foreground">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </Stage>

        {/* La vitrine */}
        <Stage id="vitrine" className="px-5 pb-28 md:px-10 md:pb-44">
          <div className="relative z-20 mx-auto max-w-7xl">
            <Reveal className="max-w-3xl">
              <p className="eyebrow text-berry">La vitrine</p>
              <h2 className="display mt-5 text-5xl text-primary md:text-8xl">
                Tout ce qui fait <em className="italic text-crust-deep">craquer</em>.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-12 md:gap-8">
              {showcase.map((item, i) => (
                <Reveal key={item.n} className={item.span} delay={(i % 2) * 120}>
                  <TiltCard className="group relative rounded-[2rem] shadow-soft hover:shadow-lift">
                    <div className={cn("overflow-hidden rounded-[2rem]", item.ratio)}>
                      <img
                        src={item.photo}
                        alt={item.alt}
                        loading="lazy"
                        className={cn(
                          "size-full object-cover transition-transform duration-700 group-hover:scale-105",
                          "pos" in item && item.pos,
                        )}
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 rounded-[2rem] bg-linear-to-t from-cocoa/85 via-cocoa/10 to-transparent"
                      />
                    </div>
                    <span className="tilt-pop-sm absolute left-6 top-6 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold tracking-widest text-cocoa">
                      {item.n}
                    </span>
                    <div className="tilt-pop absolute inset-x-6 bottom-6 text-cream md:inset-x-8 md:bottom-8">
                      <h3 className="display text-4xl md:text-5xl">{item.name}</h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/85 md:text-base">
                        {item.text}
                      </p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </Stage>

        {/* Avis */}
        <Stage
          id="avis"
          bg="bg-cocoa bg-cocoa-glow"
          className="px-5 py-28 text-cream md:px-10 md:py-44"
        >
          <div className="relative z-20 mx-auto max-w-7xl">
            <Reveal className="flex flex-col items-center text-center">
              <p className="eyebrow text-crust">Ils en parlent mieux que nous</p>
              <p className="display mt-6 text-[7rem] leading-none md:text-[13rem]">{shop.rating}</p>
              <Stars className="[&_svg]:size-6" />
              <p className="mt-3 text-sm text-cream/70">sur 5 · {shop.reviewCount} avis Google</p>
            </Reveal>

            <div className="mt-16 grid gap-5 md:mt-24 md:grid-cols-2 md:gap-x-[26rem] md:gap-y-10">
              {reviews.map((r, i) => (
                <Reveal key={r.author} delay={(i % 2) * 120}>
                  <TiltCard max={6} className="rounded-3xl">
                    <figure className="rounded-3xl border border-cream/15 bg-cream/8 p-7 backdrop-blur-md">
                      <Stars />
                      <blockquote className="mt-4 font-display text-xl leading-snug md:text-2xl">
                        « {r.text} »
                      </blockquote>
                      <figcaption className="eyebrow mt-5 text-cream/60">{r.author}</figcaption>
                    </figure>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </Stage>

        {/* Horaires & accès */}
        <Stage id="infos" className="px-5 py-28 md:px-10 md:py-40">
          <div className="relative z-20 mx-auto grid max-w-7xl gap-14 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-6">
              <Reveal>
                <p className="eyebrow text-berry">Horaires & accès</p>
                <h2 className="display mt-5 text-5xl text-primary md:text-7xl">
                  On vous attend, <em className="italic text-crust-deep">dès 6h45</em>.
                </h2>
              </Reveal>

              <Reveal delay={120}>
                <dl className="mt-10 max-w-lg">
                  {hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex items-baseline justify-between gap-4 border-b border-border py-4"
                    >
                      <dt className="font-display text-2xl text-primary">{h.day}</dt>
                      <dd
                        className={cn(
                          "text-right text-base tabular-nums",
                          h.closed ? "text-berry" : "text-foreground/80",
                        )}
                      >
                        {h.slots}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <div className="md:col-span-6">
              <Reveal>
                <TiltCard className="rounded-[2rem] shadow-lift" max={6}>
                  <div className="overflow-hidden rounded-[2rem] bg-card">
                    <img
                      src={facade}
                      alt="La devanture de la boulangerie Pain Sucré, rue Sommeville"
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="grid gap-6 p-7 sm:grid-cols-2 md:p-9">
                      <div>
                        <p className="eyebrow flex items-center gap-2 text-muted-foreground">
                          <MapPin className="size-4 text-berry" /> Adresse
                        </p>
                        <p className="mt-3 font-display text-2xl leading-tight text-primary">
                          {shop.street}
                          <br />
                          {shop.city}
                        </p>
                      </div>
                      <div>
                        <p className="eyebrow flex items-center gap-2 text-muted-foreground">
                          <Phone className="size-4 text-berry" /> Téléphone
                        </p>
                        <a
                          href={shop.phoneHref}
                          className="mt-3 block font-display text-2xl text-primary transition-colors hover:text-berry"
                        >
                          {shop.phone}
                        </a>
                      </div>
                      <div className="flex flex-wrap gap-3 sm:col-span-2">
                        <Button asChild variant="pill" size="xl">
                          <a href={shop.mapsHref} target="_blank" rel="noreferrer">
                            Ouvrir l'itinéraire <ArrowUpRight />
                          </a>
                        </Button>
                        <Button asChild variant="pillOutline" size="xl">
                          <a href={shop.phoneHref}>Appeler</a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>

              <Reveal delay={120}>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-foreground/80 backdrop-blur-sm"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Stage>
      </main>

      {/* Pied de page */}
      <footer className="relative z-20 overflow-hidden bg-cocoa px-5 pb-8 pt-20 text-cream md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-center font-script text-[22vw] leading-none text-crust md:text-[15vw]">
            Pain Sucré
          </p>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-6 text-sm text-cream/60 md:flex-row">
            <p className="flex items-center gap-2">
              <Clock className="size-4" /> Fermé le lundi · Ouvert le dimanche matin
            </p>
            <p>
              {shop.street}, {shop.city}
            </p>
            <p>© 2026 Pain Sucré</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
