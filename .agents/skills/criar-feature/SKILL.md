---
name: criar-feature
description: Conduz uma entrevista estruturada com o usuário para coletar todo o contexto necessário antes de implementar uma nova feature. Use quando o usuário pedir para criar uma nova funcionalidade, tela, componente ou fluxo no projeto.
---

# Criar Feature — Entrevista de Levantamento de Requisitos

Antes de escrever qualquer código, conduza uma entrevista estruturada com o usuário para coletar todos os requisitos e contexto da nova feature. O objetivo é eliminar ambiguidades e garantir que a implementação seja feita corretamente na primeira tentativa.

## Como Conduzir a Entrevista

1. Apresente-se brevemente: informe que antes de implementar, você precisa entender a feature em profundidade.
2. Faça as perguntas em blocos temáticos, não todas de uma vez.
3. Adapte as perguntas ao contexto: se o usuário já informou algo na descrição inicial, não repita a pergunta.
4. Ao final, apresente um resumo completo do que foi levantado e peça confirmação antes de começar a implementação.

---

## Bloco 1 — Design e Referência Visual

- Você tem a referência do Figma desse componente/tela?
  - Se sim: peça o link ou o node ID do Figma. Use o MCP do Figma para extrair o contexto visual (`mcp-figma` skill).
  - Se não: pergunte se há algum protótipo, print ou descrição visual de como deve ficar.
- Qual é o estilo visual esperado? Segue o padrão atual do projeto ou tem algo diferente?
- Existem variantes desse componente (estados: vazio, carregando, erro, sucesso)?

---

## Bloco 2 — Interações e Comportamento

- Quais são as interações possíveis com esse componente/tela?
  - Exemplos: cliques, hovers, drag, inputs, filtros, paginação, modais.
- Existe alguma animação ou transição esperada?
- O componente tem estados diferentes (ativo/inativo, expandido/colapsado, selecionado)?
- Existe algum comportamento responsivo (mobile, tablet, desktop)?

---

## Bloco 3 — Dados e Integração

- As informações exibidas vêm do banco de dados ou são estáticas?
  - Se do banco: já existe a tabela/entidade necessária ou precisa criar?
  - Se estáticas: os dados já estão definidos ou precisam ser configurados?
- Existe alguma API externa envolvida?
- Quais campos/atributos precisam ser exibidos ou manipulados?
- Os dados precisam ser filtrados, ordenados ou paginados?

---

## Bloco 4 — Validações e Regras de Negócio

- Quais são as validações de campos que preciso considerar?
  - Exemplos: obrigatório, formato (e-mail, CPF, data), limite de caracteres, valor mínimo/máximo.
- Existe alguma regra de negócio que condiciona o comportamento?
  - Exemplos: só pode salvar se X, só exibe para usuário com perfil Y.
- Há permissões ou controle de acesso envolvido (quem pode ver/editar/deletar)?
- Existe algum dado que não pode ser alterado após criado?

---

## Bloco 5 — Fluxo de Telas

- Qual é o fluxo de telas dessa feature?
  - De onde o usuário vem antes de chegar nessa tela?
  - Para onde vai após completar a ação?
- Existe algum fluxo alternativo (cancelar, voltar, redirecionamento por erro)?
- Essa feature envolve múltiplos passos (wizard/stepper)?
- Precisa atualizar alguma outra tela ou componente ao concluir a ação?

---

## Bloco 6 — Erros e Feedbacks ao Usuário

- Que avisos preciso passar no caso de erro?
  - Erros de validação de formulário (campo inválido, obrigatório).
  - Erros de servidor/API (timeout, dado não encontrado, sem permissão).
- Como deve ser o feedback de sucesso? (toast, redirect, modal, mensagem inline)
- O sistema deve confirmar antes de executar ações destrutivas (deletar, sobrescrever)?
- Existe algum estado de carregamento visível para o usuário (skeleton, spinner)?

---

## Bloco 7 — Perguntas Complementares (sugeridas conforme contexto)

Use estas perguntas quando forem relevantes ao tipo de feature:

- **Performance**: Existe um volume de dados grande? Precisa de lazy loading ou virtualização?
- **Internacionalização**: O texto precisa estar em múltiplos idiomas?
- **Acessibilidade**: Existe algum requisito de acessibilidade (ARIA, navegação por teclado)?
- **Notificações**: A feature deve gerar alguma notificação (e-mail, push, in-app)?
- **Histórico/Auditoria**: As alterações precisam ser registradas/logadas?
- **Testes**: Existem casos de teste específicos que devo garantir?
- **Prazo**: Existe alguma prioridade ou data de entrega para essa feature?

---

## Resumo Final

Ao terminar a entrevista, produza um documento de resumo estruturado assim:

```markdown
## Resumo da Feature: [Nome da Feature]

### Descrição Geral
[O que essa feature faz em 2-3 frases]

### Referência Visual
[Link do Figma ou descrição visual]

### Interações
[Lista das interações e estados]

### Dados
[Origem dos dados, entidades envolvidas, campos relevantes]

### Validações e Regras de Negócio
[Lista de validações e regras]

### Fluxo de Telas
[Origem → Tela principal → Destino(s)]

### Feedbacks ao Usuário
[Mensagens de erro, sucesso, carregamento]

### Observações Adicionais
[Qualquer outro contexto relevante]
```

Após apresentar o resumo, pergunte: **"Esse resumo está correto? Posso começar a implementação?"**

Só inicie a implementação após a confirmação do usuário.
