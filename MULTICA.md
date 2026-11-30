# ToDoList com Multica

Exercício individual da Aula 14. A aplicação usa React, Vite e TypeScript e salva as tarefas no `localStorage`. O Engineer implementou as issues e abriu os PRs. O Reviewer conferiu os critérios de aceitação. Depois da revisão, o merge foi autorizado pelo aluno e executado pelo Engineer.

## Issues e evidências

| Issue | Resultado | PR | Merge em Brasília |
|---|---|---|---|
| `TODO-1` | Criação e listagem de tarefas, validação do título vazio e persistência após recarregar. | [PR #1](https://github.com/pedropaglioni/ToDoList-multica/pull/1) | 29/11/2026 às 23:34:41 |
| `TODO-2` | Conclusão, edição e remoção de tarefas com persistência. | [PR #2](https://github.com/pedropaglioni/ToDoList-multica/pull/2) | 29/11/2026 às 23:52:54 |
| `TODO-3` | A lista abre vazia e registra o erro no console quando o JSON salvo está corrompido. | [PR #3](https://github.com/pedropaglioni/ToDoList-multica/pull/3) | 30/11/2026 às 00:08:11 |

No PR da `TODO-3`, o teste confirmou que a lista já abria vazia antes da correção. A asserção do registro no console falhou nessa primeira execução. Depois da correção, o mesmo teste passou e verificou os dois comportamentos. O PR também registra que o lint e o build passaram. [Evidência no PR #3](https://github.com/pedropaglioni/ToDoList-multica/pull/3)

## Métricas do Multica

| Issue | Tempo de ciclo | Espera em revisão | Achados do Reviewer | Runs de correção | Defeitos pós-merge |
|---|---|---|---|---|---|
| `TODO-1` | A preencher | A preencher | 0 | A preencher | Não verificado |
| `TODO-2` | A preencher | A preencher | A preencher | A preencher | Não verificado |
| `TODO-3` | A preencher | A preencher | A preencher | A preencher | Não verificado |

O parecer da `TODO-1` confirmou os três critérios de aceitação e recomendou o merge sem pedir alterações. Use os pareceres das outras duas issues para preencher seus achados.

- **Tempo de ciclo.** Em **Work → All issues**, abra a issue e procure em **Activity** a primeira entrada em **In Progress** e a entrada em **Done**. Subtraia os horários.
- **Espera em revisão.** Anote o intervalo da entrada em **In Review** até seu comentário chamando o Reviewer. Se houve espera entre o parecer final e o pedido de merge, some também esse intervalo e registre o critério usado.
- **Achados do Reviewer.** Conte as falhas identificadas nos pareceres antes do merge. Conte cada falha uma vez, mesmo se reaparecer em uma nova revisão.
- **Runs de correção.** Abra o **Execution log** e conte as execuções do Engineer disparadas para corrigir achados. A implementação inicial, a revisão e o merge têm funções próprias no fluxo.
- **Defeitos pós-merge.** Registre apenas os problemas encontrados depois de integrar o PR. Use `0` quando você verificar o resultado e não encontrar problemas.

## Feedback e reflexão

- **Feedback que virou regra.** Registre qual orientação precisou ser repetida e como foi incorporada às instruções do Engineer. Se nenhuma precisou ser repetida, registre esse resultado.
- **Aprendizado pessoal.** Conte o que a revisão ajudou a verificar e compare o processo com o que você estima que levaria trabalhando sozinho no terminal. Use como exemplo uma das três issues.

[Exemplo guiado da Aula 14](https://paulossjunior.github.io/aula-extensao/curiosidades/orquestracao-e-observabilidade/#exemplo-guiado-todo-list-com-multica-individual)
