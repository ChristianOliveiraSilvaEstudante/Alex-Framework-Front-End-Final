"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function useInfiniteScroll({
  carregarPagina,
  proximaPaginaInicial = 2,
  temMaisInicial = true,
  rootMargin = "0px 0px 300px 0px",
}) {
  const [itens, setItens] = useState([]);
  const [temMais, setTemMais] = useState(temMaisInicial);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const sentinelaRef = useRef(null);
  const proximaPaginaRef = useRef(proximaPaginaInicial);
  const temMaisRef = useRef(temMaisInicial);
  const carregandoRef = useRef(false);
  const controladorRef = useRef(null);

  const carregarMais = useCallback(async () => {
    if (carregandoRef.current || !temMaisRef.current) return;
    carregandoRef.current = true;
    const controlador = new AbortController();
    controladorRef.current = controlador;
    setCarregando(true);
    setErro(null);

    try {
      const resultado = await carregarPagina(proximaPaginaRef.current, controlador.signal);
      if (controlador.signal.aborted) return;
      proximaPaginaRef.current += 1;
      temMaisRef.current = resultado.temMais;
      setItens((atuais) => [...atuais, ...resultado.itens]);
      setTemMais(resultado.temMais);
    } catch (falha) {
      if (controlador.signal.aborted) return;
      setErro(falha instanceof Error ? falha.message : String(falha));
    } finally {
      carregandoRef.current = false;
      controladorRef.current = null;
      if (!controlador.signal.aborted) setCarregando(false);
    }
  }, [carregarPagina]);

  const observando = temMais && !erro;
  const quantidadeItens = itens.length;

  // quantidadeItens recria o observador após cada página: a observação inicial
  // dispara de novo se a sentinela ainda estiver visível (tela não preenchida).
  useEffect(() => {
    const sentinela = sentinelaRef.current;
    if (!observando || !sentinela) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((entrada) => entrada.isIntersecting)) carregarMais();
      },
      { rootMargin },
    );
    observador.observe(sentinela);

    return () => {
      observador.disconnect();
    };
  }, [observando, carregarMais, rootMargin, quantidadeItens]);

  useEffect(() => {
    return () => {
      controladorRef.current?.abort();
    };
  }, []);

  return { itens, temMais, carregando, erro, sentinelaRef, tentarNovamente: carregarMais };
}
