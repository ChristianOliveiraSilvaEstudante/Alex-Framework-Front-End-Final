import Image from "next/image";
import BotaoAnalytics from "./BotaoAnalytics";
import { fotos } from "./fotos";

const SIZES_BANNER = "(max-width: 1151px) 100vw, 1120px";
const SIZES_FOTO = "(max-width: 767px) 100vw, (max-width: 1151px) 33vw, 363px";
const SIZES_DESTAQUE = "(max-width: 767px) 100vw, (max-width: 1151px) 66vw, 741px";

function Legenda({ foto }) {
  return (
    <figcaption className="mt-2 text-sm text-slate-600">
      <span className="font-semibold text-slate-900">{foto.titulo}</span> — foto de{" "}
      <a href={foto.unsplash} className="underline hover:text-slate-900" rel="noopener noreferrer">
        {foto.autor}
      </a>{" "}
      (Unsplash)
    </figcaption>
  );
}

export default function GaleriaPage() {
  const [banner, ...demais] = fotos;

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Atividade 9</p>
        <h1 className="font-(family-name:--font-titulo) text-4xl font-bold text-slate-900">
          Galeria Multimídia
        </h1>
        <p className="max-w-3xl text-slate-700">
          Oito paisagens servidas pelo <code>next/image</code> em formatos modernos e tamanhos
          responsivos, com tipografia auto-hospedada pelo <code>next/font</code> e um painel de
          gráficos carregado sob demanda via <code>next/dynamic</code>.
        </p>
      </header>

      <section aria-labelledby="titulo-fotos" className="space-y-4">
        <h2 id="titulo-fotos" className="font-(family-name:--font-titulo) text-2xl font-semibold">
          Fotografias
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          <li className="md:col-span-3">
            <figure>
              <Image
                src={banner.imagem}
                alt={banner.alt}
                priority
                placeholder="blur"
                sizes={SIZES_BANNER}
                className="h-auto w-full rounded-lg"
              />
              <Legenda foto={banner} />
            </figure>
          </li>
          {demais.map((foto) => (
            <li key={foto.id} className={foto.destaque ? "md:col-span-2" : undefined}>
              <figure>
                <div className="relative aspect-[3/2] overflow-hidden rounded-lg md:aspect-auto md:h-60">
                  <Image
                    src={foto.imagem}
                    alt={foto.alt}
                    fill
                    placeholder="blur"
                    sizes={foto.destaque ? SIZES_DESTAQUE : SIZES_FOTO}
                    className="object-cover"
                  />
                </div>
                <Legenda foto={foto} />
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <BotaoAnalytics fotos={fotos.map(({ id, titulo }) => ({ id, titulo }))} />
    </div>
  );
}
