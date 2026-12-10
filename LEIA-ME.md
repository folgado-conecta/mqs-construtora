# MQS Construtura e Soluções Imobiliárias: site REAL

Cliente do Bernardino. Vai pro ar (não é conceito). Pesquisa e dados: `../../pesquisa/pesquisa-mqs.md`.

## Estado (10/12/2026)
- Pronto: abertura (símbolo se desenha como planta, entra MQS e o slogan) e herói com casa em linhas que se monta sozinha. Topo, menu (celular e computador) e botão fixo de WhatsApp.
- Em montagem (esqueleto na página): Do crédito às chaves (estrela), Como funciona (6 passos + quiz), Serviços, Dúvidas, Obras e projetos, Quem somos, Contato.

## Arquivos
- `index.html`, `style.css`, `app.js` (abertura, menu, WhatsApp), `casa.js` (casa 3D por estágios: terreno, fundação, paredes, telhado, portas e janelas), `logo.js` (logo vetorizado do PDF; gerar com `python3 tools/gerar_logo.py`).
- `python3 tools/build_single.py` gera `mqs-site.html` (arquivo único, versionado pra mandar pro cliente).
- Pular a abertura: `#pular` no fim do endereço.

## Marca
Azul `#1C314C`, cinza `#E6E6E6`, laranja `#FF9933`. Fonte: Poppins nos textos. A Pirulen (logo e títulos) ainda não veio, por isso os títulos usam Poppins 800.

## Pendências com o cliente
- Cidade, CNPJ, CREA do engenheiro.
- Base dos "30% mais barato" (não entra no site antes).
- Modelos de casa, metragem, custo por m² e prazo de obra (o simulador usa valores de exemplo marcados como estimativa).
- Se precisa ter terreno, se FGTS entra, quais faixas de crédito atendem.
- Fotos reais de obras, projetos e equipe. Logo em vetor e fonte Pirulen.
- Domínio (provavelmente mqs.com.br) e onde hospedar.
- WhatsApp usado: (27) 9 9748-6731, tirado do material de identidade visual. Confirmar.

## Estado (10/12)
Todas as seções montadas: abertura, herói, Do crédito às chaves (simulador de exemplo), Como funciona (6 passos + quiz), Serviços, Dúvidas, Obras (espaços de foto), Quem somos (texto base), Contato.
Falta do cliente: fotos reais, cidade, CNPJ/CREA, tempo de empresa, base dos "30%", prazos, confirmar WhatsApp/e-mail, domínio.
- Confirmar com a MQS: o percentual da Caixa (exemplo do site: 75%) vale sobre a avaliação do imóvel pronto ou sobre o orçamento da obra? Terreno entra como entrada? Custo por m² (exemplo: R$ 3.000).
