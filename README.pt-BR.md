# ARA 1613 · Laboratório de Física do Pêndulo

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1613 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1613 logo" width="96" align="left">

**Período, energia e velocidade do pêndulo, com correção para ângulos grandes.**

Laboratório de Física do Pêndulo is a local, private TypeScript agent (swinging pendulum arc, accent #a3e635). Interface trilíngue: inglês padrão, português e espanhol no seletor visível EN/PT/ES, preferência salva em `localStorage`.
Everything runs on your machine: no account, no telemetry, no external
network, zero dependencies (standard library only), server bound to
`127.0.0.1:16130`.

<br clear="left">

![Interface](assets/print.png)

## O que faz

Entradas:
- `lengthM` — Comprimento do fio (m), demo 1, range 0.01–100
- `gravity` — Gravidade (m/s²), demo 9.81, range 0.1–100
- `angleDeg` — Ângulo de soltura (°), demo 30, range 0–179
- `massKg` — Massa do corpo (kg), demo 0.5, range 0.001–1000

Saídas:
- `period` — Período (corrigido) (s)
- `frequency` — Frequência (Hz)
- `maxSpeed` — Velocidade máxima embaixo (m/s)
- `height` — Altura de soltura (m)
- `energy` — Energia mecânica (J)

![Gráfico gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1613 demo
ARA 1613 Pendulum Physics Lab — demo (2026-12-18)
  period = 2.0404 s
  frequency = 0.4901 Hz
  maxSpeed = 1.6213 m/s
  height = 0.1340 m
  energy = 0.6571 J
```

## Como rodar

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

## Testes

```console
make check
```

Tests cover the physics core against known values, input validation,
the trilingual page (same i18n key set in EN/PT/ES, selector and saved
preference), the three linked READMEs, and the deterministic chart diff.

## Privacidade

Local-first: inputs never leave the machine, the server listens only on
`127.0.0.1:16130`, and there are no external requests, CDNs or telemetry.

## Limites honestos

Pêndulo ideal de massa pontual, sem atrito nem arrasto; a correção angular é o primeiro termo da série. Educational model, not a substitute for professional
measurement, engineering sign-off or official guidance.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
