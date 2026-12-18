[English](README.md) · [Português](README.pt-BR.md) · **Español**

![demo](assets/demo.gif)

# <img src="assets/logo.svg" width="42" alt="logo"> ARA 1405 — Rastreador de Planetas

> Un desfile de planetas a simple vista: elongación, brillo y el mejor cielo — tarde o mañana — para cualquier día del año.

## Qué hace

Elige un día del año y el hemisferio: un modelo simplificado de órbitas circulares estima, de Mercurio a Saturno, la elongación respecto al Sol, la magnitud aproximada, una nota de visibilidad y si cada planeta es del cielo de la tarde o de la mañana.

- Mercurio a Saturno, planificación a simple vista
- Elongación + magnitud + nota de visibilidad
- Ventana tarde / mañana / toda la noche
- Interfaz trilingüe (EN/PT/ES), local-first, cero dependencias (Node 22+ type stripping)

![print](assets/print.png)

## Demo (determinista, sin conexión)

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

## Cómo ejecutarlo

```console
./bin/ara1405 demo
./bin/ara1405 plan exemplo/planets.json
./bin/ara1405 serve   # http://127.0.0.1:14050
```

Then open <http://127.0.0.1:14050> — English by default, with PT/ES
selector (preference saved in your browser).

## API local

| Ruta | Descripción |
|---|---|
| `GET /` | Interfaz web trilingüe (EN por defecto, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1405","porta":14050}` |
| `GET /api/demo` | Resultado de la demo determinista en JSON |
| `POST /api/plan` | Cálculo principal con tu JSON |

Example input: [`exemplo/planets.json`](exemplo/planets.json).

## Pruebas

```console
make check
```

## Privacidad

Todo corre en tu máquina: el servidor escucha solo en `127.0.0.1:14050`, sin telemetría, sin CDN y sin llamadas externas. Tus datos nunca salen de la computadora.

## Límites honestos

Modelo simplificado de órbitas circulares con fases fijas: estimaciones de planificación, no valores de efemérides. Confirma noches especiales en un almanaque actual o planetario.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
