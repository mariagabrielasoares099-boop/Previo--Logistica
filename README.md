# Previo.ai 🚚

**Quanto um atraso na liberação da nota fiscal custa em alimento perdido?** O Previo é um protótipo, nascido no meu primeiro hackathon, que simula o risco de perecíveis vencerem em trânsito quando o WMS atrasa.

- **Demo:** https://previo-logistica.vercel.app
- **Código:** https://github.com/mariagabrielasoares099-boop/Previo--Logistica

![Tela inicial do Previo](docs/tela.jpg)

> Os números são uma **estimativa educacional**, calculada por fórmula heurística. Prophet e XGBoost são a arquitetura proposta; não há modelos treinados neste repositório.

## O que dá para ver em 1 minuto

1. Na demo, clique em **Carga Local**, **Gargalo WMS** e **Rota Crítica** e veja o risco mudar.
2. Regra de cálculo: [`src/services/risk.ts`](src/services/risk.ts) (pura, usada pela API e pelo navegador).
3. Resiliência: [`src/hooks/useRisco.ts`](src/hooks/useRisco.ts), com debounce, cache e cancelamento.
4. API: [`src/app/api/risco/route.ts`](src/app/api/risco/route.ts), com validação e limite de requisições.

## O hackathon

![Sala do hackathon durante uma apresentação](public/hackathon.jpg)

| Perrengue na reta final | O que aprendi |
|---|---|
| Erro 429 (rate limit) sob estresse | Cache e estado no frontend, sem requisição redundante |
| Acoplamento com o `@base44/sdk` | Separar a regra de negócio da plataforma |
| Cache de deploy servindo a versão antiga | Testar a publicação cedo, não só o código |

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · Zod · Vitest · GitHub Actions · Vercel

## Como rodar

Requer Node.js 22 ou mais novo.

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run lint
npm run build
```

## API

`POST /api/risco`

```bash
curl -X POST http://localhost:3000/api/risco \
  -H 'Content-Type: application/json' \
  -d '{"atrasoWms":14,"shelfLife":72,"horasRota":28,"valorCarga":35000}'
```

```json
{"probabilidade":57,"prejuizo":19950,"horasTotais":42,"consumoPct":58,"nivel":"moderado"}
```

| Status | Quando |
|---|---|
| 403 | `Origin` de outro site |
| 413 / 415 | corpo acima de 1 KB ou sem `application/json` |
| 400 | corpo que não é JSON |
| 422 | campo ausente, desconhecido ou fora da faixa |
| 429 | mais de 60 requisições por minuto no mesmo IP (por instância), com `Retry-After` |

## Design e acessibilidade

- Paleta de logística em tokens `:root` ([`globals.css`](src/app/globals.css)): base grafite e ardósia, azul-aço para rota e telemetria, âmbar para ações e alertas; verde e vermelho só indicam risco.
- Regra 1/3 no Hero e no Simulador: controle em um terço, visualização em dois.
- Tema escuro e claro, escolhido por um botão no topo e lembrado no navegador.
- Uma seção por página, com paginação no final e endereço próprio (`#simulador`, por exemplo).
- Brilho de fundo que acompanha o ponteiro, desligado com `prefers-reduced-motion`.
- Menu no celular, foco visível, link para pular ao conteúdo e respeito a `prefers-reduced-motion`.
- Layout conferido em 360, 768 e 1440 px.

## Segurança

Headers em `vercel.json` e varredura de segredos na CI. A API não usa segredos.

**Trade-off da CSP:** `script-src` e `style-src-attr` aceitam `'unsafe-inline'`, porque o Next.js injeta scripts inline na página estática e nonces exigiriam renderizar a cada requisição. A página não recebe conteúdo de terceiros nem usa `innerHTML`, o que limita o risco.

## Estrutura

```
src/
├── app/          # página e rota /api/risco
├── components/   # seções da página e simulador
├── hooks/        # useRisco
└── services/     # regra de cálculo, schema e rate limit (sem React/Next)
```

## Autoria

Desenvolvido por Maria Gabriela Soares, com apoio do Claude Code. A [primeira versão, em HTML e JavaScript puro](https://github.com/mariagabrielasoares099-boop/Previo-Logistica), continua disponível.
