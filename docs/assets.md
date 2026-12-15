# Currículos e capturas de tela

Arquivos que o site espera, mas que só podem ser adicionados pelo autor. Enquanto faltarem,
o site não mostra links nem imagens provisórias.

## Currículos (PDF)

| Idioma | Arquivo |
|---|---|
| Português | `public/resume/curriculo-valter-silva-pt.pdf` |
| Inglês | `public/resume/resume-valter-silva-en.pdf` |

- A existência do arquivo é verificada no build (`src/lib/resume.ts`). Depois de adicionar um PDF,
  rode `npm run build` de novo.
- Cada idioma mostra apenas o próprio arquivo, no cabeçalho ("Currículo"), na apresentação e no
  contato. Sem o PDF daquele idioma, nenhum desses links aparece.
- Os links fazem download direto do arquivo local.

## Capturas de tela dos projetos

Uma pasta por projeto em `public/projects/<slug>/` (já criadas: `orca-ai`, `jurimetria-ia`, `eitanol`).
Sem capturas, o projeto aparece só com texto: a vitrine e o painel nunca mostram imagens provisórias.

1. Use apenas telas reais da aplicação em funcionamento.
2. Formato WebP (ou PNG), de preferência abaixo de 400 KB. Telas de desktop com pelo menos 1600 px de
   largura; telas de celular na proporção original (a galeria centraliza capturas verticais).
3. Nomeie em ordem: `01-<tela>.webp`, `02-<tela>.webp`…
4. Declare cada captura no arquivo do projeto (`src/data/projects/<slug>.ts`), com as dimensões reais
   do arquivo e texto alternativo nos dois idiomas:

   ```ts
   screenshots: [
     {
       src: "/projects/orca-ai/01-clientes.webp",
       width: 1600,
       height: 1000,
       alt: { pt: "Lista de clientes com busca paginada", en: "Customer list with paginated search" },
     },
   ],
   ```

   As dimensões definem a composição da galeria (larga ou vertical) e evitam deslocamento de layout.
5. A primeira captura também vira a capa do projeto na vitrine da home e a imagem de
   compartilhamento (Open Graph) da página do projeto.
6. Rode `npm run test:e2e`: a suíte confere se cada captura declarada existe.

### Revisão de privacidade antes de publicar

Obrigatória para todas as capturas, especialmente as do Jurimetria IA (dados de processos judiciais):

- [ ] Nenhum nome real de parte, advogado, juiz ou servidor.
- [ ] Nenhum CPF, CNPJ, RG, e-mail, telefone, endereço, CEP ou dado bancário.
- [ ] Nenhum número de processo real (use dados fictícios de demonstração).
- [ ] Nenhuma chave de API, token, URL interna ou credencial visível.
- [ ] Coautor do projeto (Jurimetria IA) de acordo com a publicação das telas.
- [ ] Dados de demonstração preferíveis a dados mascarados: borrões podem ser revertidos.

### Capturas necessárias (Etapa 04B)

Só telas reais, com dados fictícios ou de teste. A primeira de cada lista é a capa da vitrine
(paisagem, de preferência 1600 × 1000 ou maior). Prefira 3 a 5 capturas por projeto.

| Projeto | Capturas |
|---|---|
| EiFreela | 1. Fila de oportunidades com a pontuação de compatibilidade · 2. CRM em quadro Kanban · 3. Detalhe de uma oportunidade com os critérios da pontuação · 4. Rascunho de proposta gerado pela IA, antes da revisão · 5. Tela em largura de celular, se a interface for responsiva |
| Jurimetria IA | 1. Painel de jurimetria com gráficos · 2. Cadastro de um processo com partes e pedidos · 3. Resultado da análise de uma decisão (com anonimização visível) · 4. Estado "Pendente/Erro" com nova tentativa · 5. Upload de PDF ou DOCX |
| EiAudit | 1. Relatório de uma auditoria na aplicação web · 2. Página do PDF exportado (A4) · 3. Histórico de auditorias da conta · 4. Diagnóstico por IA identificado como simulado |
| EiFounder | 1. Visão geral de um negócio no workspace · 2. Planejamento editável · 3. Pesquisa e validação com resultados registrados · 4. Exportação do pacote (tela ou manifesto) · 5. Interface em inglês |
| EiTrade | Definir depois da revisão do repositório: painel principal, indicadores e fundamentos, notícias, grafo |
| AiPulse | Definir depois da revisão: janela principal no Windows, widget, configuração das integrações |

Para os outros projetos (lista compacta) bastam 1 ou 2 capturas da tela principal, sem capa na home.
