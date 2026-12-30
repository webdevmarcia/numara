# Alojamento Numara — Site

Site do Alojamento Numara (Rua Formosa 19, 2910-501 Setúbal). React + Vite + Tailwind CSS 4 + Framer Motion.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/ para publicar
```

## Editar conteúdos

Quase tudo está em **`src/data/site.js`**: contactos, preços, quartos, datas ocupadas, avaliações, políticas, FAQ e distâncias.

## Fotos

As fotos estão em `public/` e os caminhos definem-se em `src/data/site.js`:

| Onde aparece | Definição em `site.js` | Ficheiros |
|---|---|---|
| Topo da página | `fotoHero` | `public/capa.jpg` |
| Bem-vindo | `fotoSobre` | `public/quarto.jpg`, `public/halljpg.jpg` |
| Quartos | `fotos` de cada quarto | `public/quartos/` |
| Comodidades | `fotosComodidades` | `public/cozinha.jpg`, `casabanho.jpg`, `varanda.jpg` |

Logótipo: `public/logo.svg` (site) e `public/logo.png` (alta resolução). Se uma foto faltar, aparece um fundo verde com a folha.

## Por preencher antes de publicar

Em `src/data/site.js`: telefone, WhatsApp, email, redes sociais, IBAN, preços dos quartos (`preco: null` mostra "Preço sob consulta"), taxas e sinal.

## Reservas e pagamentos

O site não tem servidor, por isso a reserva é concluída assim:

1. O hóspede escolhe as datas, o quarto, preenche os dados e o método de pagamento.
2. Recebe uma referência e envia o pedido por **WhatsApp** ou **email** com um clique.
3. Se preencher `stripePaymentLink` em `site.js` (Payment Link do Stripe), o pagamento por cartão abre o checkout seguro do Stripe.

As datas ocupadas são definidas manualmente em `ocupacao` (`site.js`). Para disponibilidade em tempo real e pagamento
automático do valor exato, é preciso um backend (ex.: Stripe Checkout + sincronização iCal com o Booking/Airbnb).
