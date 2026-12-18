**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# <img src="assets/logo.svg" width="42" alt="logo"> ARA 1405 — Planet Tracker

> A naked-eye planet parade: elongation, brightness and the best sky — evening or morning — for any day of the year.

## What it does

Pick a day of the year and hemisphere: a simplified circular-orbit model estimates Mercury through Saturn's elongation from the Sun, approximate magnitude, a visibility score and whether each planet belongs to the evening or morning sky.

- Mercury to Saturn, naked-eye planning
- Elongation + magnitude + visibility score
- Evening / morning / all-night window
- Trilingual UI (EN/PT/ES), local-first, zero dependencies (Node 22+ type stripping)

![print](assets/print.png)

## Demo (deterministic, offline)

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

## Run it

```console
./bin/ara1405 demo
./bin/ara1405 plan exemplo/planets.json
./bin/ara1405 serve   # http://127.0.0.1:14050
```

Then open <http://127.0.0.1:14050> — English by default, with PT/ES
selector (preference saved in your browser).

## Local API

| Route | Description |
|---|---|
| `GET /` | Trilingual web UI (EN default, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1405","porta":14050}` |
| `GET /api/demo` | Deterministic demo result as JSON |
| `POST /api/plan` | Main computation with your JSON |

Example input: [`exemplo/planets.json`](exemplo/planets.json).

## Tests

```console
make check
```

## Privacy

Everything runs on your machine: the server binds only to `127.0.0.1:14050`, there is no telemetry, no CDN and no external network call. Your inputs never leave the computer.

## Honest limits

Simplified circular-orbit model with fixed phases: planning estimates, not ephemeris values. Confirm special nights with a current almanac or planetarium.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
