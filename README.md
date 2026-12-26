# Previo.ai — versão Next.js

Aplicação que simula o risco de alimentos perecíveis vencerem em trânsito quando o WMS atrasa a liberação de notas fiscais. Projeto de hackathon.

A [primeira versão](https://github.com/mariagabrielasoares099-boop/Previo-Logistica) é uma landing page em HTML e JavaScript puro. Esta refaz o projeto em React, TypeScript e Next.js, com uma API REST em Node.js.

> O simulador usa uma **fórmula heurística**. Prophet e XGBoost são a arquitetura proposta; não há modelos treinados neste repositório, e os exemplos do topo da página são ilustrativos.

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · Zod · Vitest · Vercel

## Como rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run lint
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

## Segurança

Headers em `vercel.json`. A API não usa segredos; se um dia usar, ele vai em variável de ambiente da Vercel, sem o prefixo `NEXT_PUBLIC_`.

**Trade-off da CSP:** `script-src` e `style-src-attr` aceitam `'unsafe-inline'`. O Next.js injeta scripts inline na página estática, e nonces exigiriam renderizar a cada requisição. A migração possível é gerar o nonce em `proxy.ts` e abrir mão da página estática. A página não recebe conteúdo de terceiros nem usa `innerHTML`, o que limita o risco.

## O aprendizado do hackathon no código

No hackathon, o erro 429 apareceu nos testes finais. Aqui o hook `src/hooks/useRisco.ts` usa debounce, cache em memória e cancelamento de requisições, e cai para o cálculo local se a API falhar.

## Estrutura

```
src/
├── app/          # página e rota /api/risco
├── components/   # seções da página e simulador
├── hooks/        # useRisco
└── services/     # regra de cálculo, schema e rate limit (sem React/Next)
```

A foto do evento é opcional: salve como `public/hackathon.jpg`.

Desenvolvido por Maria Gabriela Soares, com apoio do Claude Code.
