import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Abordagem } from "@/components/sections/empresa/Abordagem";
import { EmBreve } from "@/components/sections/empresa/EmBreve";
import { Imagem } from "@/components/sections/empresa/Imagem";

export const metadata: Metadata = {
  title: "Empresa",
  description: "Conheça a CS Group e a sua abordagem rigorosa a cada projeto.",
  alternates: { canonical: "/empresa" },
};

export default function Empresa() {
  return (
    <>
      <PageIntro title="Construir e comunicar com o mesmo rigor.">
        Na CS Group, acompanhamos projetos imobiliários com rigor, transparência e atenção ao detalhe. Valorizamos relações de confiança e soluções pensadas para criar valor duradouro em cada etapa.
      </PageIntro>
      <Imagem />
      <Abordagem />
      <EmBreve />
    </>
  );
}
