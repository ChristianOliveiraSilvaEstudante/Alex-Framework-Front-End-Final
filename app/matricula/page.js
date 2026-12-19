import FormularioMatricula from "./FormularioMatricula";

export const metadata = {
  title: "Formulário de Matrícula — Atividade 10",
};

export default function MatriculaPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Formulário de Matrícula</h1>
        <p className="text-slate-600">
          Preencha os dados para solicitar sua matrícula. Todos os campos são obrigatórios.
        </p>
        <p className="text-sm text-slate-600">
          Uso pelo teclado: <kbd>Tab</kbd> e <kbd>Shift+Tab</kbd> percorrem os campos, as{" "}
          <kbd>Setas</kbd> escolhem o turno, <kbd>Espaço</kbd> marca o aceite dos termos e{" "}
          <kbd>Enter</kbd> envia o formulário.
        </p>
      </header>
      <FormularioMatricula />
    </div>
  );
}
