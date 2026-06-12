<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=gradient&customColorList=0:1F9BD4,50:2E75B6,100:16265F&text=Calculadora%20de%20Carbono&fontColor=ffffff&fontSize=44&fontAlignY=38&desc=Meça%20sua%20pegada%20de%20CO₂%20em%20rotas%20e%20transportes&descAlignY=58&descSize=17" width="100%"/>

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)

[![Versão](https://img.shields.io/badge/Versão-1.0-27ae60?style=flat-square)](.)
[![Backend](https://img.shields.io/badge/Backend-Nenhum_(100%25_client--side)-F7DF1E?style=flat-square)](.)
[![Tamanho](https://img.shields.io/badge/Tamanho-Lightweight-1F9BD4?style=flat-square)](.)
[![Offline](https://img.shields.io/badge/Offline-Compatível-2E75B6?style=flat-square)](.)

</div>

---

## 🌱 Sobre o Projeto

**Calculadora de Carbono** é uma aplicação web interativa, desenvolvida inteiramente em **JavaScript puro**, que permite ao usuário calcular e visualizar as **emissões de CO₂** geradas por diferentes modais de transporte em rotas específicas.

Sem servidor, sem banco de dados, sem dependências externas — tudo roda diretamente no navegador, offline, com dados de rotas configuráveis via arquivo JavaScript.

> **Motivação:** Conscientizar sobre o impacto ambiental das escolhas de transporte, oferecendo uma ferramenta educativa e de tomada de decisão baseada em dados reais de emissões por modal.

---

## ✨ Funcionalidades

- 🗺️ **Seleção de rotas** — Rotas pré-configuradas com distâncias reais
- 🚗 **Múltiplos modais** — Carro, moto, ônibus, trem, metrô, bicicleta, a pé
- 📊 **Comparativo visual** — Gráfico de barras com emissões por modal
- 🔢 **Cálculo em tempo real** — Resultado atualiza ao mudar a rota
- 📋 **Tabela detalhada** — CO₂ em kg por passageiro por modal
- 📱 **Responsivo** — Funciona em desktop e mobile
- ⚙️ **Configurável** — Dados de rotas editáveis em `routes-data.js`

---

## 🧮 Como Funciona o Cálculo

<div align="center">

```
Emissão (kg CO₂) = Distância (km) × Fator de Emissão (kg CO₂/km·passageiro)
```

</div>

### Fatores de Emissão Utilizados

| Modal de Transporte | Fator (kg CO₂/km·passageiro) | Fonte |
|---|---|---|
| 🚗 Carro (solo) | 0.171 | IPCC / EPA |
| 🚗 Carro (carpool 3 pessoas) | 0.057 | Calculado |
| 🏍️ Moto | 0.103 | ANTT/INMETRO |
| 🚌 Ônibus urbano | 0.089 | UITP |
| 🚂 Trem/Metrô | 0.041 | UITP |
| ✈️ Avião (voo doméstico) | 0.255 | ICAO |
| 🚲 Bicicleta | 0.000 | — |
| 🚶 A pé | 0.000 | — |

---

## 📂 Estrutura do Projeto

```
calculadoracarbono/
├── index.html          ← Estrutura principal da página
├── app.js              ← Controlador: orquestra UI e cálculos
├── calculator.js       ← Lógica de cálculo de emissões de CO₂
├── config.js           ← Configurações globais e fatores de emissão
├── routes-data.js      ← Base de dados de rotas (distâncias)
├── Ui.js               ← Manipulação do DOM e renderização de gráficos
└── css/
    └── style.css       ← Estilos da interface
```

---

## 💻 Código — Arquitetura Modular

<details>
<summary><strong>📄 calculator.js — Motor de cálculo</strong></summary>

```javascript
// calculator.js — Cálculo de emissões de CO₂

import { FATORES_EMISSAO } from './config.js';

/**
 * Calcula emissões de CO₂ para todos os modais em uma rota.
 * @param {number} distanciaKm - Distância da rota em quilômetros
 * @returns {Object} Mapa modal → emissão em kg CO₂
 */
export function calcularEmissoes(distanciaKm) {
    const resultado = {};

    for (const [modal, fator] of Object.entries(FATORES_EMISSAO)) {
        resultado[modal] = {
            emissao_kg: +(distanciaKm * fator).toFixed(3),
            distancia_km: distanciaKm,
            fator_usado: fator
        };
    }

    return resultado;
}

/**
 * Classifica os modais por emissão (do mais limpo ao mais poluente).
 */
export function rankearPorEmissao(emissoes) {
    return Object.entries(emissoes)
        .sort(([, a], [, b]) => a.emissao_kg - b.emissao_kg)
        .map(([modal, dados]) => ({ modal, ...dados }));
}

/**
 * Calcula economia de CO₂ vs. carro solo.
 */
export function calcularEconomia(emissoes) {
    const baselineCarro = emissoes['carro_solo']?.emissao_kg ?? 0;
    return Object.fromEntries(
        Object.entries(emissoes).map(([modal, dados]) => [
            modal,
            {
                ...dados,
                economia_kg: +(baselineCarro - dados.emissao_kg).toFixed(3),
                economia_pct: baselineCarro > 0
                    ? Math.round((1 - dados.emissao_kg / baselineCarro) * 100)
                    : 0
            }
        ])
    );
}
```

</details>

<details>
<summary><strong>📄 routes-data.js — Base de dados de rotas</strong></summary>

```javascript
// routes-data.js — Rotas configuráveis

export const ROTAS = [
    {
        id: "sp_centro_aeroporto",
        nome: "São Paulo — Centro → Aeroporto (GRU)",
        distancia_km: 32.4,
        cidade: "São Paulo",
        modais_disponiveis: ["carro_solo", "onibus", "metro", "moto"]
    },
    {
        id: "rj_centro_barra",
        nome: "Rio de Janeiro — Centro → Barra da Tijuca",
        distancia_km: 23.8,
        cidade: "Rio de Janeiro",
        modais_disponiveis: ["carro_solo", "onibus", "brt", "moto", "bicicleta"]
    },
    {
        id: "curitiba_terminal_parque",
        nome: "Curitiba — Terminal Central → Parque Barigui",
        distancia_km: 8.2,
        cidade: "Curitiba",
        modais_disponiveis: ["carro_solo", "onibus_brt", "bicicleta", "a_pe"]
    }
    // Adicione novas rotas aqui
];

/**
 * Retorna rota por ID.
 */
export function getRotaPorId(id) {
    return ROTAS.find(r => r.id === id) ?? null;
}
```

</details>

<details>
<summary><strong>📄 Ui.js — Renderização dinâmica</strong></summary>

```javascript
// Ui.js — Renderização de gráfico e tabela

export function renderizarGrafico(emissoes, containerId) {
    const container = document.getElementById(containerId);
    const maxEmissao = Math.max(...Object.values(emissoes).map(e => e.emissao_kg));

    const html = Object.entries(emissoes)
        .sort(([,a],[,b]) => a.emissao_kg - b.emissao_kg)
        .map(([modal, dados]) => {
            const largura = maxEmissao > 0
                ? Math.round((dados.emissao_kg / maxEmissao) * 100)
                : 0;
            const cor = dados.emissao_kg === 0 ? '#27ae60'
                      : largura > 70          ? '#e74c3c'
                      :                         '#2E75B6';
            return `
              <div class="barra-linha">
                <span class="modal-label">${modal}</span>
                <div class="barra" style="width:${largura}%; background:${cor}"></div>
                <span class="valor-label">${dados.emissao_kg} kg CO₂</span>
              </div>`;
        }).join('');

    container.innerHTML = html;
}
```

</details>

---

## 🚀 Como Usar

```bash
# Clonar o repositório
git clone https://github.com/fassir/calculadoracarbono.git
cd calculadoracarbono

# Abrir no navegador (opção 1 — direto)
open index.html

# Abrir no navegador (opção 2 — com servidor local)
npx serve .
# Acesse: http://localhost:3000
```

### Adicionar nova rota

```javascript
// Em routes-data.js, adicione ao array ROTAS:
{
    id: "sua_rota_custom",
    nome: "Sua Cidade — Origem → Destino",
    distancia_km: 15.0,   // distância real em km
    cidade: "Sua Cidade",
    modais_disponiveis: ["carro_solo", "onibus", "bicicleta"]
}
```

---

## 🛠️ Stack Tecnológica

<div align="center">

[![My Skills](https://skillicons.dev/icons?i=js,html,css&theme=dark)](https://skillicons.dev)

</div>

[![JavaScript ES6+](https://img.shields.io/badge/JavaScript-ES6%2B_Módulos-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](.)
[![HTML5](https://img.shields.io/badge/HTML5-Semântico-E34F26?style=flat-square&logo=html5&logoColor=white)](.)
[![CSS3](https://img.shields.io/badge/CSS3-Grid_%2F_Flexbox-1572B6?style=flat-square&logo=css3&logoColor=white)](.)
[![Zero Deps](https://img.shields.io/badge/Dependências-Zero-27ae60?style=flat-square)](.)
[![Offline Ready](https://img.shields.io/badge/Offline-Ready-16265F?style=flat-square)](.)

---

## 🌍 Impacto e Aplicações

| Caso de Uso | Benefício |
|---|---|
| Planejamento de mobilidade urbana | Comparar impacto de modais antes de viajar |
| Educação ambiental em escolas | Ferramenta didática sobre pegada de carbono |
| Relatórios ESG corporativos | Calcular emissões de deslocamentos de colaboradores |
| Eventos e conferências | Estimar e compensar CO₂ dos participantes |
| Políticas de mobilidade | Apoiar decisões baseadas em dados reais |

---

## 👤 Autor

<div align="center">

| | |
|---|---|
| **Nome** | Fabio Piassi |
| **LinkedIn** | [linkedin.com/in/fabio-piassi](https://linkedin.com/in/fabio-piassi) |
| **GitHub** | [github.com/fassir](https://github.com/fassir) |

</div>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=120&color=gradient&customColorList=0:16265F,50:2E75B6,100:1F9BD4&section=footer" width="100%"/>

*Desenvolvido por [Fabio Piassi](https://github.com/fassir) • Calculadora de Carbono — JavaScript puro, zero dependências*

</div>
