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
| `TODO-1` | ≈ 13–14 min | Horários a confirmar | 0 | 0 | 0 observados |
| `TODO-2` | ≈ 8–10 min | Horários a confirmar | 0 | 0 | 0 observados |
| `TODO-3` | ≈ 7 min | Horários a confirmar | 0 | 0 | 0 observados |

O tempo de ciclo vai da entrada em **In Progress** até **Done**. Os tempos acima são estimativas, pois os registros do Multica mostram horários relativos arredondados. Para a `TODO-1`, usei o horário da captura da execução inicial e o horário de merge para estimar o intervalo. Para a `TODO-2`, a primeira entrada em **In Progress** não aparece isolada na captura, então usei a criação e a entrada em **In Review** como limites para estimar quando o trabalho começou. Na `TODO-3`, as capturas registram a entrada em **In Progress** cerca de 41 minutos antes e a entrada em **Done** cerca de 34 minutos antes.

A espera em revisão soma dois intervalos, da entrada em **In Review** até o pedido ao Reviewer e do parecer final até o pedido de merge. Os horários desses eventos precisam ser confirmados com mais precisão no histórico de cada issue.

Os três pareceres ficaram em **Ready to merge**, sem pedidos de alteração. Na `TODO-1`, o Reviewer conferiu a criação de tarefas, a rejeição de títulos vazios e a persistência no Edge com Playwright. Na `TODO-2`, conferiu se concluir, editar e remover continuavam valendo após remontar o app com os dados salvos. Na `TODO-3`, voltou à versão anterior para reproduzir a falha e executou o mesmo teste com a correção. O aluno relatou que não encontrou defeitos depois dos merges nem observou conflitos.

## Feedback e reflexão

Não precisei repetir nenhuma orientação ao Engineer durante as três issues.

Na minha experiência, foi bem mais rápido fazer a atividade com o Multica do que eu esperava levar trabalhando sozinho no terminal, e gostei bastante de usar a ferramenta. Na `TODO-3`, o Reviewer confirmou que o teste falhava pelo motivo certo antes da correção e passava depois. Isso me deu uma evidência clara para decidir pelo merge.

[Exemplo guiado da Aula 14](https://paulossjunior.github.io/aula-extensao/curiosidades/orquestracao-e-observabilidade/#exemplo-guiado-todo-list-com-multica-individual)
