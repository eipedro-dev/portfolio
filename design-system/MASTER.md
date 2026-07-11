# Design System — Pedro H® Portfolio

Fonte de verdade global. Páginas específicas podem sobrescrever em `design-system/pages/<page>.md`.

## Direção

- **Estilo:** Dark editorial / cinematic (referência: NAKULA design studio)
- **Padrão:** Vitrine de leads — hero de impacto, prova social, serviços, CTA WhatsApp
- **Dials:** Variance 7 (moderno/ousado) · Motion 7 (padrão+) · Density 3 (espaçoso)

## Cores (tokens em `app/globals.css`)

| Token | Valor | Uso |
|---|---|---|
| `--background` | `#0a0a0b` | Fundo global (nunca #000 puro — OLED smear) |
| `--foreground` | `#ededed` | Texto principal |
| `--muted` | `#a1a1aa` | Texto secundário |
| `--accent` | `#ff4d00` | CTA/realce (laranja-vermelho da referência) |
| `--line` | `rgba(255,255,255,0.14)` | Bordas/divisores |
| Wordmark | `#e5e2dc` | Off-white do logotipo gigante |

Regras: contraste texto ≥ 4.5:1; accent só para ação/realce; verde `green-400` apenas no status "disponível".

## Tipografia

- **Display/corpo:** Archivo (variável, eixo `wdth`) — wordmark com `font-stretch: 115%`, weight 800
- **Labels/detalhes:** Space Grotesk (`font-grotesk`) — uppercase, tracking largo (0.15em–0.35em), tamanhos 10–13px
- Escala fluida com `clamp()` para display; corpo base 15–16px, line-height 1.6

## Motion (GSAP)

- **Easing padrão:** `expo.out` para entradas; `power2.inOut` para transições de página
- **Entradas:** texto revela com `yPercent: 115` dentro de wrapper `overflow-hidden`; stagger 0.05–0.12s
- **Durações:** micro 150–300ms; entradas 0.7–1.1s; nunca > 1.6s
- **Sempre** respeitar `prefers-reduced-motion` (checar antes da timeline)
- Página: overlay `yPercent` 0.4s `power2.inOut` (montado na raiz do layout)

## Componentes / padrões

- Pills: `rounded-full`, borda `--line`, `backdrop-blur-md`, hover → borda/texto accent, min-height 44px
- Botões accent: borda `accent/70`, texto accent, hover preenche accent
- Grain overlay: SVG turbulence, opacity 0.06, `mix-blend-overlay`
- Ícones: SVG inline estilo Lucide, stroke 2.5 — **nunca emoji**

## Evitar

- Visuais "baratos" + animações rápidas demais
- Preto puro `#000000`
- Placeholder-only labels em formulários; hover como única affordance
