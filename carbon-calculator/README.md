# Calculadora de Pegada de Carbono

Uma aplicação web moderna e premium para calcular a pegada de carbono de diferentes meios de transporte. Este projeto foi desenvolvido com foco em modularidade, design limpo (Glassmorphism) e facilidade de uso.

## 🚀 Funcionalidades

- **Cálculo de Emissão**: Calcula o CO₂ emitido com base na distância e no meio de transporte.
- **Comparação Visual**: Converte a emissão em "número de árvores necessárias" para absorção.
- **Rotas Pré-definidas**: Seleção rápida de rotas populares (ex: SP - RJ, Lisboa - Porto).
- **Design Premium**: Interface responsiva com efeitos de vidro (glassmorphism) e gradientes modernos.

## 📂 Estrutura do Projeto

O projeto segue uma arquitetura modular utilizando objetos globais:

| Arquivo | Descrição |
|---------|-----------|
| `config.js` | Armazena constantes e fatores de emissão (ex: 0.192 kg/km para carros). |
| `routes-data.js` | Contém dados de rotas populares pré-cadastradas. |
| `calculator.js` | Lógica pura de cálculo (separada da UI). |
| `Ui.js` | Gerencia a manipulação do DOM e atualizações de tela. |
| `app.js` | Ponto de entrada que inicializa a aplicação e escuta eventos. |
| `index.html` | Estrutura HTML principal. |
| `css/style.css` | Estilos CSS com tema escuro e moderno. |

## 🛠️ Como Usar

1. Clone ou baixe este repositório.
2. Navegue até a pasta `carbon-calculator`.
3. Abra o arquivo `index.html` em seu navegador preferido (Chrome, Firefox, Edge).
4. Insira uma distância ou escolha uma rota popular e clique em "Calcular Impacto".

## 🎨 Design System

- **Fonte**: [Outfit](https://fonts.google.com/specimen/Outfit) (Google Fonts).
- **Cores**: Paleta escura (`#0f172a`) com acentos em verde neon (`#00f260`) e azul (`#0575e6`).

---
Desenvolvido com 💚 para um futuro mais sustentável.
