import { LinkButton } from "@/components/LinkButton";
import { constructionServices, visualizationServices } from "@/data/services";

type Area = { title: string; text: string; items: { title: string }[]; href: string; cta: string };

const areas: Area[] = [
  {
    title: "Construção e execução de obras",
    text: "Para quem quer construir ou remodelar e procura uma empresa que execute com rigor.",
    items: constructionServices.slice(0, 3),
    href: "/construcao",
    cta: "Ver mais",
  },
  {
    title: "Visualização arquitetónica 3D",
    text: "Para quem precisa de mostrar um projeto com clareza antes de o executar ou vender.",
    items: visualizationServices.slice(0, 3),
    href: "/visualizacao-3d",
    cta: "Ver mais",
  },
];

const additionalServices: Area[] = [
  {
    title: "Promoção imobiliária",
    text: "Para promover e divulgar imóveis e projetos imobiliários.",
    items: [{ title: "Promoção e divulgação de projetos imobiliários" }],
    href: "/contactos",
    cta: "Ver mais",
  },
  {
    title: "Construção civil",
    text: "Para executar trabalhos de construção civil.",
    items: [{ title: "Construção civil" }],
    href: "/construcao",
    cta: "Ver mais",
  },
  {
    title: "Aluguer de maquinaria e equipamentos",
    text: "Para apoiar trabalhos de obra com maquinaria e equipamentos.",
    items: [{ title: "Maquinaria e equipamentos para obras" }],
    href: "/contactos",
    cta: "Ver mais",
  },
];

export function DuasAreas() {
  return (
    <section className="bg-bruma/50 py-16 md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-6">
        <h2 className="max-w-2xl font-display text-3xl font-light sm:text-4xl md:text-5xl">Cinco áreas, uma marca.</h2>
        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-carvao/10">
          {areas.map((a, index) => (
            <div key={a.title} className={`flex h-full flex-col items-center border-t border-carvao/10 pt-6 text-center ${index === 0 ? "md:pr-8" : "md:pl-8"}`}>
              <h3 className="font-display text-2xl sm:text-3xl">{a.title}</h3>
              <p className="mt-3 text-mineral">{a.text}</p>
              <ul className="mt-6 w-full divide-y divide-bruma border-y border-bruma">
                {a.items.map((s) => <li key={s.title} className="py-3 text-center text-sm">{s.title}</li>)}
              </ul>
              <div className="mt-auto pt-8">
                <LinkButton href={a.href}>{a.cta}</LinkButton>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-carvao/10 pt-10">
          <div className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-carvao/10">
            {additionalServices.map((a, index) => (
              <div
                key={a.title}
                className={`flex h-full flex-col items-center text-center ${
                  index === 0
                    ? "md:pr-8"
                    : `border-t border-carvao/10 pt-8 md:border-t-0 md:pt-0 ${index === 1 ? "md:px-8" : "md:pl-8"}`
                }`}
              >
                <h4 className="font-display text-2xl sm:text-3xl">{a.title}</h4>
                <p className="mt-3 text-mineral">{a.text}</p>
                <ul className="mt-6 w-full divide-y divide-bruma border-y border-bruma">
                  {a.items.map((s) => <li key={s.title} className="py-3 text-center text-sm">{s.title}</li>)}
                </ul>
                <div className="mt-auto pt-8">
                  <LinkButton href={a.href}>{a.cta}</LinkButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
