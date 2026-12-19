import { formatarMoeda } from "@/lib/amortizacao";

export default function TabelaDetalhada({ titulo, tabela }) {
  return (
    <details className="cartao">
      <summary className="cursor-pointer font-medium text-slate-900">
        {titulo}: ver as {tabela.length} parcelas
      </summary>
      <div className="mt-3 max-h-96 overflow-auto" tabIndex={0} role="region" aria-label={`Tabela mês a mês — ${titulo}`}>
        <table className="w-full min-w-[36rem] text-right text-sm tabular-nums">
          <caption className="sr-only">
            {titulo}: parcela, juros, amortização e saldo devedor de cada mês
          </caption>
          <thead className="sticky top-0 bg-white">
            <tr className="border-b border-slate-300">
              <th scope="col" className="py-2 pr-4">Mês</th>
              <th scope="col" className="py-2 pr-4">Parcela</th>
              <th scope="col" className="py-2 pr-4">Juros</th>
              <th scope="col" className="py-2 pr-4">Amortização</th>
              <th scope="col" className="py-2">Saldo devedor</th>
            </tr>
          </thead>
          <tbody>
            {tabela.map((linha) => (
              <tr key={linha.mes} className="border-b border-slate-100">
                <th scope="row" className="py-1 pr-4 font-normal">{linha.mes}</th>
                <td className="py-1 pr-4">{formatarMoeda(linha.parcela)}</td>
                <td className="py-1 pr-4">{formatarMoeda(linha.juros)}</td>
                <td className="py-1 pr-4">{formatarMoeda(linha.amortizacao)}</td>
                <td className="py-1">{formatarMoeda(linha.saldo)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
