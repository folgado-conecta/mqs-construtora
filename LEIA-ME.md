# MQS Construtura e Soluções Imobiliárias

Site da MQS (esboço inicial, ainda em validação com o cliente).

## Publicação

- Hospedagem: GitHub Pages, branch `main`, raiz do repositório (repositório público, como os outros sites).
- Link provisório: https://folgado-conecta.github.io/mqs-construtora/
- Domínio: ainda não definido (quando existir, criar o arquivo `CNAME` e o DNS no Registro.br).

## Passos no GitHub

1. Settings, General: deixar o repositório público (o Pages não funciona em privado nesse plano).
2. Settings, Pages, fonte: branch `main`, pasta raiz.
3. Com domínio próprio: informar em Custom domain e marcar **Enforce HTTPS** depois do DNS.

## Arquivos

`index.html`, `style.css`, `app.js` (menu, simulador, passos, quiz), `casa.js` (casa em 3D), `logo.js` (logo vetorizado), `lib/three.min.js`, `fonts/`.

## O que falta (confirmar com a MQS)

- Fotos reais das obras, da equipe e tempo de empresa.
- Cidade, CNPJ e CREA.
- Confirmar WhatsApp, e-mail e Instagram do site.
- Os 80% da Caixa valem sobre a avaliação do imóvel pronto ou sobre o orçamento da obra? O terreno entra como entrada? Percentual de exemplo do site: 75%. Custo por m² de exemplo: R$ 3.000.
- Base do "30% mais barato" (ainda não está no site).
- Prazos, modelos e metragens.
- Fonte Pirulen original e logo vetorial.
- No lançamento oficial: remover o `noindex` do `index.html` e liberar o `robots.txt`. Hoje o site está bloqueado para o Google de propósito.

## Cuidados

- Os valores do simulador são exemplos.
- Não colocar senha, chave de acesso ou dado de cliente no repositório.
- Não apagar a `main` nem usar force push.
