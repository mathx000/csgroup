import { LinkButton } from "@/components/LinkButton";
import { Steps } from "@/components/Steps";

const promoterProcess = [
  { title: "Envie-nos a informação do seu projeto ou terreno", text: "" },
  { title: "Receba o desenho e o orçamento personalizados", text: "" },
  { title: "Feche a parceria da sua vida", text: "" },
  { title: "Comece o projeto dos seus sonhos", text: "" },
];

export function ComoTrabalhamos() {
  return (
    <section className="mx-auto max-w-site px-5 py-16 sm:px-6 md:py-24">
      <h2 className="font-display text-3xl font-light sm:text-4xl md:text-5xl">Quer ser promotor imobiliário?</h2>
      <div className="mt-10 md:mt-12"><Steps items={promoterProcess} /></div>
      <div className="mt-8 text-center">
        <LinkButton href="/contactos">Entrar em contacto</LinkButton>
      </div>
    </section>
  );
}
