
# 🚀 Testes k6 para QuickPizza 🍕

## 👀 Visão geral
Este repositório contém testes de performance k6 para [QuickPizza](https://quickpizza.grafana.com). Cada script acessa `/api/quotes` e gera um relatório HTML automaticamente via `handleSummary`.

## 🛠️ Pré-requisitos
- k6 instalado e disponível no PATH

## 🧪 Testes disponíveis
- `tests/smoke.js`: 1 VU por 1s ⚡
- `tests/load.js`: ramp up até 5 VUs, mantém, depois reduz 📈
- `tests/stress.js`: aumenta em etapas até 60 VUs, depois reduz 🔥
- `tests/spike.js`: pico rápido até 30 VUs 🚨
- `tests/soak.js`: sobe até 5 VUs, mantém 3min, depois reduz 💧

## ▶️ Como rodar
- `k6 run tests/smoke.js`
- `k6 run tests/load.js`
- `k6 run tests/stress.js`
- `k6 run tests/spike.js`
- `k6 run tests/soak.js`

## 📊 Relatórios
Os relatórios são gerados automaticamente pela função `handleSummary` e salvos em `results/*.html`.

## 🖥️ Dashboard web
Você pode rodar com o dashboard web embutido assim:

- `K6_WEB_DASHBOARD=true k6 run tests/load.js`

## 🌐 Base URL opcional
Para sobrescrever a URL alvo:

- `BASE_URL=https://quickpizza.grafana.com k6 run tests/smoke.js`
