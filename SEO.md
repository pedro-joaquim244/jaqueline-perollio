# SEO técnico — Jaqueline Andreza Perollio

## Melhorias implementadas

- HTML estático da página inicial é renderizado durante `npm run build`. Nome, texto principal, perguntas frequentes, serviços e demais seções ficam disponíveis sem esperar o JavaScript. A aplicação hidrata esse HTML para preservar as interações.
- `<html lang="pt-BR">`, título, descrição, autor, robots, canonical absoluto, Open Graph e Twitter Card configurados. O cartão social é gerado em WebP no formato 1200 × 630.
- `sitemap.xml` lista somente a página inicial, pois o site tem uma única página indexável. As âncoras das seções não viram URLs duplicadas.
- `robots.txt` permite o rastreamento e aponta para o sitemap. Ambos são escritos no build com a mesma URL canônica.
- JSON-LD Schema.org descreve `WebSite`, `WebPage`, `Person` e os serviços de acompanhamento psicológico e Neuropsicologia. `ProfessionalService` só é incluído se endereço, cidade e estado forem preenchidos. Horários, contato, CRP, redes, mapa e coordenadas são omitidos quando não informados.
- Não há schema de avaliações ou classificações. As avaliações visíveis no site não são convertidas em dados estruturados nem recebem notas agregadas.
- Há um único H1, seguido pelas seções em H2 e subtítulos em H3. As fotografias usam ALT descritivo; os logotipos decorativos ficam com ALT vazio dentro de links acessíveis por nome.
- A imagem principal usa `fetchpriority="high"`, preload responsivo e dimensões declaradas. As outras fotos usam variantes WebP com `srcset`, lazy loading e decodificação assíncrona.
- O logotipo foi reduzido de PNG 1450 × 750 para WebP 725 × 375: 314 KB para cerca de 57 KB, sem mudança de proporção. A imagem de compartilhamento é gerada a partir do retrato já existente.
- Os arquivos fotográficos originais, sem referências internas e com vários megabytes, continuam no repositório como fontes, mas são removidos da saída estática. A publicação atual fica em torno de 8 MB, incluindo variantes WebP.
- Fontes mantêm `display=swap`; animações respeitam `prefers-reduced-motion`; os tamanhos intrínsecos das imagens reduzem deslocamentos de layout.
- Dependências de Playwright e `gh-pages` sem uso no projeto foram removidas. `sharp` permanece como dependência de build para a imagem social.
- Domínio, contato e presença local podem ser configurados pelas variáveis listadas em `.env.example`. O Place ID de avaliação já presente no projeto também gera um link de perfil no Maps sem requisição de API. Nenhuma cidade, localização, CRP ou avaliação foi inferida de imagens.

## Informações encontradas no projeto

- **Profissional:** Jaqueline Andreza Perollio.
- **Atuação descrita:** Psicologia e especialista em Neuropsicologia; o conteúdo também menciona Psicologia e Pedagogia.
- **Serviços citados:** acompanhamento psicológico, avaliação e intervenção neuropsicológica.
- **Modalidades citadas:** online e presencial.
- **Públicos e áreas citados:** atendimento infantil, público neurodivergente, TEA, Deficiência Intelectual, Educação Especial, Terapia Cognitivo-Comportamental e Análise do Comportamento.
- **WhatsApp:** o número é configurado exclusivamente em `src/config/whatsapp.js` e também usado nos dados estruturados. O formato brasileiro é validado antes de criar o link `wa.me`.
- **Cidade, estado, endereço profissional, CRP e horários:** não encontrados preenchidos no projeto. Há um link direto de avaliação com Place ID; o site usa esse mesmo ID para formar um link do perfil no Google Maps e oferecê-lo no rodapé. `VITE_GOOGLE_REVIEW_URL` e `VITE_MAPS_URL` podem ser substituídos no deploy. A cidade e os dados do perfil ainda precisam ser conferidos com a profissional.

Esses itens refletem o conteúdo existente e precisam ser confirmados pela profissional antes da publicação. A cidade e o estado não foram incluídos em títulos ou textos locais porque não constam nos dados disponíveis. O site não cria páginas repetidas por município.

## Palavras-chave estratégicas

- Jaqueline Andreza Perollio psicóloga
- psicóloga especialista em Neuropsicologia
- avaliação neuropsicológica
- intervenção neuropsicológica
- atendimento psicológico online
- atendimento psicológico presencial
- atendimento psicológico infantil
- Terapia Cognitivo-Comportamental
- Análise do Comportamento
- atendimento ao público neurodivergente

Quando cidade e estado forem confirmados e estiverem consistentes com o Perfil da Empresa no Google, use combinações naturais como “avaliação neuropsicológica em [cidade]” e “psicóloga em [cidade]”. Não replique páginas trocando apenas o nome de cidades.

## Domínio e publicação

Os arquivos usam a raiz `/` em qualquer domínio. `VITE_SITE_URL` é opcional e aceita uma origem HTTP(S), sem caminho. Na Vercel, quando não definida, o build usa `VERCEL_PROJECT_PRODUCTION_URL` em produção ou `VERCEL_URL` na implantação. As variáveis de sistema devem estar disponíveis no build. Para um domínio oficial estável, configure `VITE_SITE_URL` no projeto da Vercel.

Sem URL pública, o build funciona e mantém os dados estruturados; canonical, URLs de compartilhamento e sitemap são omitidos para evitar endereços incorretos. O `robots.txt` continua permitindo rastreamento.

Para atender com cidade, endereço, contatos, mapa e registro, preencha somente valores confirmados em `.env` ou no ambiente de build. `.env.example` documenta os nomes; `.env` está ignorado pelo Git. Confirme que o WhatsApp configurado pertence à profissional e está correto para agendamentos. Para alterá-lo, edite `WHATSAPP_NUMBER` em `src/config/whatsapp.js`, com DDI e DDD (55 + número brasileiro); um valor inválido mantém os controles desativados.

## Verificações executadas

- `npm run build`: passou; Vite produziu os arquivos estáticos e o pré-renderizador concluiu.
- Auditoria automática do build: confirmou idioma `pt-BR`, exatamente um H1, conteúdo profissional no HTML, canonical igual ao endereço do sitemap, JSON-LD parseável, ausência de caminhos de assets de desenvolvimento e existência dos arquivos referenciados pelas imagens.
- Manifesto de imagens: dimensões reais dos arquivos WebP conferidas contra as larguras declaradas no `srcset`; sem divergências.
- Saída de produção: 8,01 MB no total; JavaScript 381,95 KB bruto / 127,02 KB gzip; CSS 358,60 KB bruto / 55,09 KB gzip; logotipo WebP 56,75 KB; cartão social WebP 68 KB.
- `npm run` não lista comando de testes e o repositório não contém suíte de testes configurada. As verificações executadas fazem parte do build.
- Não foi executado Lighthouse nem há dados de campo do Search Console neste ambiente. LCP, INP, CLS e a meta de pontuação acima de 95 precisam ser medidos depois da publicação em dispositivos e condições reais; não são garantidos pelo build.

## Google Search Console

Depois de publicar no domínio definitivo:

1. Adicione a propriedade de domínio (com validação DNS) ou uma propriedade de prefixo da URL.
2. Valide a propriedade. Se escolher a opção de meta tag, passe o token em `VITE_GOOGLE_SITE_VERIFICATION`; o build adiciona a tag apenas se ainda não houver uma. Tags já presentes são preservadas.
3. Abra **Sitemaps** e envie `https://SEU-DOMÍNIO/sitemap.xml`. Confirme que o estado aparece como processado e sem erros.
4. Use **Inspeção de URL** para verificar a página inicial publicada, canonical escolhido pelo Google e permissão de indexação. Solicite indexação depois de confirmar domínio e conteúdo.
5. Consulte **Indexação > Páginas** para erros de rastreamento e exclusões. Corrija destinos quebrados, problemas de canonical e recursos bloqueados antes de repetir a solicitação.
6. Em **Desempenho > Resultados da pesquisa**, acompanhe cliques, impressões, CTR, posição média, consultas e páginas. Filtre por país Brasil e dispositivo para identificar oportunidades locais quando a cidade estiver confirmada.

Não há token de verificação nem propriedade Search Console configurados no projeto, e nenhuma conta foi acessada durante esta tarefa. O envio do sitemap e os pedidos de indexação dependem de acesso autorizado à conta.

## Acompanhamento mensal

- Registre impressões, cliques, CTR e posição média da página para os termos de marca, Neuropsicologia e serviços.
- Veja consultas com impressões e poucos cliques; ajuste título e descrição sem repetir palavras-chave.
- Confira erros de indexação, canonical selecionado, sitemap, links quebrados e alterações na URL pública.
- Compare Core Web Vitals por dispositivo e investigue LCP, INP ou CLS fora das metas com Lighthouse/PageSpeed Insights e os relatórios de campo disponíveis.
- Confirme que WhatsApp, cidade, horário, CRP, endereço, mapa e Perfil da Empresa continuam corretos e iguais em todos os canais públicos.
- Revise se as perguntas frequentes e informações de atendimento seguem verdadeiras antes de editar o conteúdo.
