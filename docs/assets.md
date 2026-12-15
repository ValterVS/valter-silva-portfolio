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

Uma pasta por projeto em `public/projects/<slug>/`. Sem capturas, o projeto aparece só com texto: a
vitrine e o painel nunca mostram imagens provisórias.

### Adicionar imagens a um projeto

1. Use apenas telas reais da aplicação em funcionamento, com dados fictícios, e faça a revisão de
   privacidade abaixo. Desktop em 1440 × 900 ou 1920 × 1080; celular e janelas nativas na proporção real.
2. Converta e copie para o site (o original não é alterado; guarde-o fora de `public/`):

   ```sh
   npm run image -- caminho/01-overview.png projects/eifreela/01-overview
   ```

   O script gera WebP quase sem perdas (ou PNG otimizado, se ficar menor), limita a largura a 2400 px,
   descarta metadados e imprime o trecho com `src`, `width` e `height` reais. Usa o `sharp` que já vem
   com o Next.js.
3. Nomeie em ordem, em minúsculas: `01-overview`, `02-<tela>`…
4. Declare as imagens no arquivo do projeto (`src/data/projects/<slug>.ts`):

   ```ts
   cover: { src: "/projects/eifreela/01-overview.webp", width: 2400, height: 1500, alt: { pt: "…", en: "…" } },
   screenshots: [
     {
       src: "/projects/eifreela/01-overview.webp",
       width: 2400,
       height: 1500,
       alt: { pt: "Fila de oportunidades com a pontuação de compatibilidade", en: "Opportunity queue with fit scores" },
       caption: { pt: "Legenda opcional", en: "Optional caption" },
     },
   ],
   ```

   - `cover` é opcional: sem ele, a capa é a primeira captura. Também vira a imagem de compartilhamento
     da página do projeto.
   - A vitrine usa uma moldura 16:10. Capturas próximas dessa proporção (1440 × 900, 1920 × 1080) a
     preenchem, com corte mínimo a partir do topo; as demais (celular, janela nativa, ultrawide)
     aparecem inteiras e centralizadas. Para a capa, prefira uma tela desktop em 16:10 ou 16:9.
   - Na galeria, capturas largas ocupam a largura toda e as verticais ficam centralizadas. Nada é
     cortado nem distorcido.
   - O texto alternativo descreve o que a tela mostra, nos dois idiomas. A legenda é opcional.
5. Publique as capas dos projetos da vitrine juntas, para que as duas colunas fiquem equilibradas.
6. Rode `npm run test:e2e`: a suíte confere se cada imagem declarada existe e, havendo capturas, testa
   a galeria (miniaturas, teclado, proporção, texto alternativo, ampliação, tema escuro) e a capa.

### Imagens de trabalhos para clientes

Só com autorização do cliente. Salve em `public/clients/<id>/` com
`npm run image -- arquivo.png clients/<id>/01-<tela>` e declare `image` no item de
`src/data/clients.ts`. Os campos `technologies` e `link` também são opcionais. Sem imagem, o item
continua só com texto.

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
