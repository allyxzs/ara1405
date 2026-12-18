[English](README.md) · **Português** · [Español](README.es.md)

![demo](assets/demo.gif)

# <img src="assets/logo.svg" width="42" alt="logo"> ARA 1405 — Rastreador de Planetas

> Um desfile de planetas a olho nu: elongação, brilho e o melhor céu — noite ou manhã — para qualquer dia do ano.

## O que faz

Escolha um dia do ano e o hemisfério: um modelo simplificado de órbitas circulares estima, de Mercúrio a Saturno, a elongação em relação ao Sol, a magnitude aproximada, uma nota de visibilidade e se cada planeta é do céu da noite ou da manhã.

- Mercúrio a Saturno, planejamento a olho nu
- Elongação + magnitude + nota de visibilidade
- Janela noite / manhã / noite toda
- Interface trilíngue (EN/PT/ES), local-first, zero dependências (Node 22+ type stripping)

![print](assets/print.png)

## Demo (determinística, offline)

```console
$ ./bin/ara1405 demo
ARA 1405 — Planet Tracker (demo: 15 December, southern sky)
- Venus    elongation   -40.1 deg  mag  -4.1  score  87.8  morning — the brilliant morning/evening star
- Mercury  elongation    24.5 deg  mag   0.3  score  74.1  evening — never far from the Sun; catch it in twilight
- Mars     elongation  -130.8 deg  mag   0.7  score  59.5  morning — reddish; brightest near opposition
- Jupiter  elongation    28.2 deg  mag  -2.0  score  29.3  evening — bright giant; moons in binoculars
- Saturn   elongation    23.9 deg  mag   0.9  score  15.9  evening — rings need a small telescope
day 349 · 3 well placed · best: Venus
```

![grafico](assets/grafico.svg)

## Como rodar

```console
./bin/ara1405 demo
./bin/ara1405 plan exemplo/planets.json
./bin/ara1405 serve   # http://127.0.0.1:14050
```

Then open <http://127.0.0.1:14050> — English by default, with PT/ES
selector (preference saved in your browser).

## API local

| Rota | Descrição |
|---|---|
| `GET /` | Interface web trilíngue (EN padrão, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1405","porta":14050}` |
| `GET /api/demo` | Resultado da demo determinística em JSON |
| `POST /api/plan` | Cálculo principal com o seu JSON |

Example input: [`exemplo/planets.json`](exemplo/planets.json).

## Testes

```console
make check
```

## Privacidade

Tudo roda na sua máquina: o servidor escuta só em `127.0.0.1:14050`, sem telemetria, sem CDN e sem chamadas externas. Suas entradas nunca saem do computador.

## Limites honestos

Modelo simplificado de órbitas circulares com fases fixas: estimativas de planejamento, não valores de efemérides. Confirme noites especiais num almanaque atual ou planetário.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
