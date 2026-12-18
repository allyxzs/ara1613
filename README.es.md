# ARA 1613 · Laboratorio de Física del Péndulo

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1613 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1613 logo" width="96" align="left">

**Periodo, energía y velocidad del péndulo, con corrección para ángulos grandes.**

Laboratorio de Física del Péndulo is a local, private TypeScript agent (swinging pendulum arc, accent #a3e635). Interfaz trilingüe: inglés por defecto, portugués y español en el selector visible EN/PT/ES, preferencia guardada en `localStorage`.
Everything runs on your machine: no account, no telemetry, no external
network, zero dependencies (standard library only), server bound to
`127.0.0.1:16130`.

<br clear="left">

![Interfaz](assets/print.png)

## Qué hace

Entradas:
- `lengthM` — Longitud del hilo (m), demo 1, range 0.01–100
- `gravity` — Gravedad (m/s²), demo 9.81, range 0.1–100
- `angleDeg` — Ángulo de salida (°), demo 30, range 0–179
- `massKg` — Masa del cuerpo (kg), demo 0.5, range 0.001–1000

Salidas:
- `period` — Periodo (corregido) (s)
- `frequency` — Frecuencia (Hz)
- `maxSpeed` — Velocidad máxima abajo (m/s)
- `height` — Altura de salida (m)
- `energy` — Energía mecánica (J)

![Gráfico generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1613 demo
ARA 1613 Pendulum Physics Lab — demo (2026-12-18)
  period = 2.0404 s
  frequency = 0.4901 Hz
  maxSpeed = 1.6213 m/s
  height = 0.1340 m
  energy = 0.6571 J
```

## Cómo ejecutarlo

```console
./bin/ara1613 demo
./bin/ara1613 calculate exemplo/input.json
./bin/ara1613 grafico assets/grafico.svg
./bin/ara1613 serve   # http://127.0.0.1:16130
./bin/ara1613 --version
```

`--lang en|pt|es` is accepted on the CLI demo heading.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1613","porta":16130}`
- `GET /api/demo` → demo input and values
- `POST /api/calculate` with the JSON inputs above → `{"values":[...]}`

## Pruebas

```console
make check
```

Tests cover the physics core against known values, input validation,
the trilingual page (same i18n key set in EN/PT/ES, selector and saved
preference), the three linked READMEs, and the deterministic chart diff.

## Privacidad

Local-first: inputs never leave the machine, the server listens only on
`127.0.0.1:16130`, and there are no external requests, CDNs or telemetry.

## Límites honestos

Péndulo ideal de masa puntual, sin fricción ni arrastre; la corrección angular es el primer término de la serie. Educational model, not a substitute for professional
measurement, engineering sign-off or official guidance.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
