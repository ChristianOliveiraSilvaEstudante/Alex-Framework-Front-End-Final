import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AvaliacaoRubrica from "@/components/AvaliacaoRubrica";

function obterCampos() {
  return {
    dominio: screen.getByLabelText(/domínio do conteúdo/i),
    clareza: screen.getByLabelText(/clareza da apresentação/i),
    qualidade: screen.getByLabelText(/qualidade do artefato/i),
  };
}

async function preencherNotas(user, notas) {
  const campos = obterCampos();
  for (const [chave, valor] of Object.entries(notas)) {
    await user.clear(campos[chave]);
    await user.type(campos[chave], String(valor));
  }
  return campos;
}

function obterResultado() {
  return screen.getByRole("status", { name: /resultado/i });
}

describe("AvaliacaoRubrica", () => {
  test("1) renderiza os três critérios zerados e a média inicial 0,00", () => {
    render(<AvaliacaoRubrica />);

    const campos = obterCampos();
    expect(campos.dominio).toHaveValue(0);
    expect(campos.clareza).toHaveValue(0);
    expect(campos.qualidade).toHaveValue(0);
    expect(screen.getAllByRole("spinbutton")).toHaveLength(3);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(obterResultado()).toHaveTextContent("Média ponderada: 0,00");
  });

  test("2) calcula a média ponderada com pesos 4, 3 e 3 após o preenchimento", async () => {
    const user = userEvent.setup();
    render(<AvaliacaoRubrica />);

    await preencherNotas(user, { dominio: 8, clareza: 7, qualidade: 5 });

    // (8×4 + 7×3 + 5×3) / 10 = 6,80 — a média simples seria 6,67
    expect(obterResultado()).toHaveTextContent("Média ponderada: 6,80");
  });

  test("3) exibe 'Aprovado' com a nota limítrofe 6,0", async () => {
    const user = userEvent.setup();
    render(<AvaliacaoRubrica />);

    await preencherNotas(user, { dominio: 9, clareza: 3, qualidade: 5 });

    const resultado = obterResultado();
    expect(resultado).toHaveTextContent("Média ponderada: 6,00");
    expect(resultado).toHaveTextContent("Situação: Aprovado");
    expect(resultado).not.toHaveTextContent(/reprovado/i);
  });

  test("4) exibe 'Reprovado' com nota abaixo de 6,0", async () => {
    const user = userEvent.setup();
    render(<AvaliacaoRubrica />);

    await preencherNotas(user, { dominio: 5.9, clareza: 6, qualidade: 6 });

    const resultado = obterResultado();
    expect(resultado).toHaveTextContent("Média ponderada: 5,96");
    expect(resultado).toHaveTextContent("Situação: Reprovado");
    expect(resultado).not.toHaveTextContent("Situação: Aprovado");
  });

  test("5) bloqueia o cálculo e mostra erro para valores fora do intervalo (11 e negativo)", async () => {
    const user = userEvent.setup();
    render(<AvaliacaoRubrica />);

    const { dominio, clareza } = await preencherNotas(user, { dominio: 11 });

    expect(dominio).toHaveAttribute("aria-invalid", "true");
    const erro = await screen.findByRole("alert");
    expect(erro).toHaveTextContent(/entre 0 e 10/i);
    expect(dominio).toHaveAccessibleDescription(/entre 0 e 10/i);
    expect(obterResultado()).not.toHaveTextContent(/aprovado|reprovado|\d,\d{2}/i);

    await preencherNotas(user, { dominio: 8, clareza: -1 });

    expect(dominio).toHaveAttribute("aria-invalid", "false");
    expect(clareza).toHaveAttribute("aria-invalid", "true");
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    expect(clareza).toHaveAccessibleDescription(/entre 0 e 10/i);
    expect(obterResultado()).not.toHaveTextContent(/aprovado|reprovado|\d,\d{2}/i);

    await preencherNotas(user, { clareza: 7 });

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(obterResultado()).toHaveTextContent("Média ponderada: 5,30");
  });

  test("6) o resultado fica numa região acessível com role='status' e aria-live", async () => {
    const user = userEvent.setup();
    render(<AvaliacaoRubrica />);

    await preencherNotas(user, { dominio: 10, clareza: 10, qualidade: 10 });

    const resultado = obterResultado();
    expect(resultado).toHaveAttribute("aria-live", "polite");
    expect(within(resultado).getByRole("heading", { name: /resultado/i })).toBeInTheDocument();
    expect(resultado).toHaveTextContent("Média ponderada: 10,00");
    expect(resultado).toHaveTextContent("Situação: Aprovado");
  });
});
