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
| `TODO-1` | 13 min 11 s | 8 min 23 s | 0 | 0 | 0 observados |
| `TODO-2` | 10 min 14 s | 5 min 46 s | 0 | 0 | 0 observados |
| `TODO-3` | 8 min 04 s | 3 min 28 s | 0 | 0 | 0 observados |

Calculei os tempos com os registros do histórico do Multica, disponíveis com precisão de segundos. O tempo de ciclo vai da entrada em **In Progress** à entrada em **Done**.

A espera em revisão soma o tempo da entrada em **In Review** até o pedido ao Reviewer e o tempo entre o parecer **Ready to merge** e o pedido de merge.

- `TODO-1` — 4 min 01 s até chamar o Reviewer e 4 min 22 s entre o parecer e o pedido de merge.
- `TODO-2` — 3 min 33 s até chamar o Reviewer e 2 min 13 s entre o parecer e o pedido de merge.
- `TODO-3` — 1 min 28 s até chamar o Reviewer e 2 min 00 s entre o parecer e o pedido de merge.

Os três pareceres ficaram em **Ready to merge**, sem pedidos de alteração. Na `TODO-1`, o Reviewer conferiu a criação de tarefas, a rejeição de títulos vazios e a persistência no Edge com Playwright. Na `TODO-2`, conferiu se concluir, editar e remover continuavam valendo após remontar o app com os dados salvos. Na `TODO-3`, voltou à versão anterior para reproduzir a falha e executou o mesmo teste com a correção. O aluno relatou que não encontrou defeitos depois dos merges nem observou conflitos.

## Feedback e reflexão

Não precisei repetir nenhuma orientação ao Engineer durante as três issues.

Na minha experiência, foi bem mais rápido fazer a atividade com o Multica do que eu esperava levar trabalhando sozinho no terminal, e gostei bastante de usar a ferramenta. Na `TODO-3`, o Reviewer confirmou que o teste falhava pelo motivo certo antes da correção e passava depois. Isso me deu uma evidência clara para decidir pelo merge.

Não encontrei defeitos depois dos merges. Como fiz este exercício apenas com o Multica, não consigo dizer se trabalhando sozinho teria encontrado mais ou menos defeitos.

[Exemplo guiado da Aula 14](https://paulossjunior.github.io/aula-extensao/curiosidades/orquestracao-e-observabilidade/#exemplo-guiado-todo-list-com-multica-individual)
