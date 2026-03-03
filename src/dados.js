export const tarefas = [
  { id: 1, titulo: "Estudar Node", concluida: false },
  { id: 2, titulo: "Fazer telas no Figma", concluida: true }
];

let nextId = 3;

export function adicionarTarefa(titulo) {
  const nova = { id: nextId++, titulo: titulo.trim(), concluida: false };
  tarefas.push(nova);
  return nova;
}
