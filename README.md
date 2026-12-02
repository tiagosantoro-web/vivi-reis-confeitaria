# Vivi Reis Confeitaria — site demonstrativo

Página única para a Vivi Reis Confeitaria (Rua Santa Cruz, 62, Centro, Santana de Parnaíba/SP), criada pela Solodev Studio como demonstração comercial.

É feita em HTML, CSS e JavaScript puros, sem dependências e sem etapa de build.

- **Repositório:** `tiagosantoro-web/vivi-reis-confeitaria`. O GitHub Pages publica direto do ramo `main`, pasta raiz.
- **No ar:** https://tiagosantoro-web.github.io/vivi-reis-confeitaria/
- **Para atualizar:** basta fazer commit e push no `main`.

## Arquivos

- `index.html`: página completa, com blocos marcados por comentários `INÍCIO`/`FIM`.
- `style.css`: estilos com prefixo `vr-`, organizados por seção. A parte responsiva fica no final.
- `script.js`: configuração (`vrConfig`), WhatsApp, menu, carrossel, lightbox, formulário e animações.
- `assets/img/`: fotos em WebP (versões grande e menor), prévia de compartilhamento, favicon e ícone do iPhone.
- `assets/fonts/`: Playfair Display (títulos) e Jost (textos), com licença SIL Open Font e hospedadas no próprio site.
- `_fontes/`: fotos originais e o script `gerar-imagens.cjs`. Esta pasta fica fora do Git.

## Seções

1. **Topo:** título e subtítulo do briefing, foto em arco, selo giratório, nota do Google e "8 anos".
2. **Faixa rolante** com as categorias.
3. **Sobre:** o texto do briefing e a frase da bio do Instagram ("8 anos deixando sua vida mais doce.").
4. **Nossas criações:**
   - 7 categorias, cada uma com o botão "Pedir orçamento" e uma mensagem própria no WhatsApp.
   - Um cartão "Tem uma ideia diferente?".
5. **O bolo dos seus sonhos:** os 5 destaques e um carrossel com 8 estilos. As fotos podem ser ampliadas.
6. **Diferenciais:** os itens do briefing, elogiados pelas clientes.
7. **Como encomendar:**
   - 4 passos.
   - Formulário: nome, pedido, data, pessoas, cobertura e ideia. Ele monta a mensagem e abre o WhatsApp. Nada é salvo pelo site.
8. **Avaliações:** nota 5,0 com link para o Google e cartão do Instagram.
9. **Contato:** endereço, WhatsApp, Instagram, mapa e botão de rota.
10. **Chamada final, rodapé e botão flutuante.**

## Configuração (início do `script.js`)

- **`whatsappNumber`:** `5511978271111`.
- **`messages`:** textos que cada botão envia. `{categoria}` vem do cartão clicado.
- **`instagram`:** `vivireis_confeitaria`.
  - É o perfil da marca.
  - O @itsvivireis é o perfil pessoal da Vivi e não entra no site.
- **`googleRating`:** nota exibida (5,0, conferida em 02/12/2026).
  - `total` está `null` até a quantidade de avaliações ser confirmada.
  - `null` no lugar do objeto esconde a nota.
- **`depoimentos`:** depoimentos reais, só com autorização. Vazio não mostra nada.

## Fotos

**Foto real:** o retrato da Vivi Reis (`assets/img/vivi-reis.webp` e `-240`), recortado de `_fontes/vivi-reis-retrato.png`. Ele aparece em três lugares:

- no círculo da seção Sobre, com a etiqueta "Vivi Reis";
- como avatar na assinatura da citação;
- ao lado do texto da chamada final.

As demais fotos são **ilustrativas** (Unsplash, licença livre), e o site avisa isso.

Para usar as fotos reais do Instagram:

1. Coloque os originais em `_fontes/`.
2. Ajuste a lista em `_fontes/gerar-imagens.cjs`.
3. Rode `node _fontes/gerar-imagens.cjs`, que gera os WebP com os mesmos nomes.

Fotos do Unsplash usadas (pelo ID):

- Hf9G2_bzuTE, m_IR4YzFVdI, xVKG3q60tAQ, 0KpfliRVLJs, ty95pbzA668, QFwAFqzwve8, fXAuCMEYGY4
- OAWe8ULkxoQ, -qQlfYB7pqM, xGf6awjYaqU, x_7yi-MBqzk, pn3OTZnnKdw, Oodbv94Sq8M, NJmKuIC8ZwE
- Rejlvd47WjI, 08maTRvOnWk, oYi_md2FLXY, eMPtVE1-BfE, jxWL76TZQNw, BeyRebTHcwE, scEnF4C22Z0

## Pendências da confeitaria

Procure `PENDENTE` no código. Nada abaixo aparece no site como fato.

- Logo oficial. Hoje o nome aparece em tipografia.
- Fotos reais das criações.
- Quantidade de avaliações no Google (o briefing cita 14).
- **Horário de atendimento.** O Google mostra fechamento às 20h e a bio do Instagram diz 11h às 18h. O horário não aparece no site até ser confirmado.
- Sabores, tamanhos, valores, antecedência mínima para encomendas.
- Entrega e retirada.
- Pronta entrega: aparece nos destaques do Instagram, mas os itens disponíveis não estão no site.
- Depoimentos autorizados de clientes.
- Domínio próprio, se houver. Depois dele, trocar as URLs de `og:url`, `og:image`, `canonical` e dos dados estruturados.

## Testado

- Larguras de 375, 480, 768, 1024 e 1440 px, sem rolagem lateral.
- Menu do celular, carrossel de estilos, lightbox (setas, teclado, deslizar, Esc).
- Validação e mensagem do formulário, botão flutuante.
- 15 links de WhatsApp, Maps, rota e mapa embutido.
- Nenhum erro no console.
