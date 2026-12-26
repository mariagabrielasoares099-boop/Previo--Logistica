# CONTRACT.md — previo-logistica
> Tier 2 | Generated 2026-12-25 | Reference: none

## Canonical reference
No external reference — patterns defined below

## Required architecture
- Route handlers valida a entrada com Zod e chama a regra em `src/services`
- `src/services` não importa React nem Next

## Forbidden anti-patterns
- `any` em TypeScript
- `console.log` no código de produção

## Locked decisions
- Next.js (App Router) + TypeScript + Tailwind, deploy na Vercel

## validation
```yaml
- pattern: "safeParse"
  in: "src/app/api/**/route.ts"
  message: "Toda rota valida a entrada com schema"
- pattern: "from ['\"](react|next)"
  absent_in: "src/services/**/*.ts*"
  message: "services não depende de React/Next"
- pattern: ":[ ]*any([^A-Za-z]|$)"
  absent_in: "src/**/*.ts*"
  message: "any proibido"
- pattern: "console[.]log"
  absent_in: "src/**/*.ts*"
  message: "console.log proibido"
```
