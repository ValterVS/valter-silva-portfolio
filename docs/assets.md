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
  contato ("Baixar currículo (PDF)" / "Download résumé (PDF)"). Sem o PDF daquele idioma, nenhum desses
  links aparece.
- Os links fazem download direto do arquivo local (atributo `download`), sem modal de escolha.
- Só os currículos gerais ficam no site. As versões especializadas (backend Java, full-stack, IA
  aplicada) são usadas individualmente em candidaturas e não vão para `public/`.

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
- [ ] Origem dos dados conhecida: uma conta de testes não garante que os dados sejam fictícios.

#### Revisão da Etapa 05C (19/12/2026)

| Projeto | Resultado |
|---|---|
| EiFreela, EiFlow, EiPulse, EiSena | Aprovados: dados fictícios ou de demonstração, sem dados pessoais, caminhos de usuário ou credenciais; arquivos sem EXIF/XMP |
| Jurimetria IA | Aprovado em 19/12/2026: processos públicos usados no TCC, divulgação autorizada pelos autores, e-mail institucional autorizado. Só estatísticas agregadas, sem partes, documentos ou números de processo. Veja `docs/publishing.md` |

Peso: todas as WebP publicadas ficam de 30% a 45% abaixo de um PNG sem perdas com os mesmos pixels;
nenhuma reconversão foi necessária. Os PNGs originais da 05B não estão no repositório; o script
`npm run image` agora avisa quando o resultado fica maior que o original.

### Capturas integradas e pendentes

Integradas na Etapa 05B, a partir dos pacotes de cada projeto (manifesto bilíngue com texto
alternativo, legenda, capa e dados de demonstração): EiFreela (7), Jurimetria IA (6), EiFlow (6),
EiPulse (5 + capa composta) e EiSena (7). Quando a capa é idêntica a uma captura da galeria, o dado
aponta para a captura, sem arquivo duplicado.

| Projeto | Pendente |
|---|---|
| EiAudit | Relatório de uma auditoria, página do PDF exportado, histórico, diagnóstico por IA identificado como simulado |
| EiFounder | Visão geral de um negócio, planejamento editável, pesquisa e validação, exportação do pacote |
| EiTrade | Pacote completo (projeto interno até lá) |

Para voltar EiAudit ou EiFounder à vitrine, adicione as capturas e mova o slug em `homeLayout`.
