import { rotuloDaCategoria } from "@/lib/acervo";

export default function TabelaAcervo({ itens }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Obras do acervo conforme os filtros aplicados</caption>
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            <th scope="col" className="px-3 py-2">Título</th>
            <th scope="col" className="px-3 py-2">Autoria</th>
            <th scope="col" className="px-3 py-2">Ano</th>
            <th scope="col" className="px-3 py-2">Situação</th>
            <th scope="col" className="px-3 py-2">Categoria</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr key={item.id} className="border-t border-slate-200">
              <th scope="row" className="px-3 py-2 font-medium">{item.titulo}</th>
              <td className="px-3 py-2">{item.autor}</td>
              <td className="px-3 py-2">{item.ano}</td>
              <td className="px-3 py-2">
                <span
                  className={`rounded px-2 py-0.5 text-xs font-medium ${
                    item.disponivel ? "bg-green-100 text-green-900" : "bg-amber-100 text-amber-900"
                  }`}
                >
                  {item.disponivel ? "Disponível" : "Emprestado"}
                </span>
              </td>
              <td className="px-3 py-2 text-slate-600">{rotuloDaCategoria(item.categoria)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
