import Link from "next/link";
import { TituloPagina } from "@/components/titulo-secao";

export default function NotFound() {
  return (
    <>
      <TituloPagina eyebrow="404" titulo="Página não encontrada" />
      <p className="mx-auto max-w-[1360px] px-6 md:px-12">
        <Link href="/" className="underline">Voltar ao início</Link>
      </p>
    </>
  );
}
