/**
 * app.js
 * Inicialização e gestão de eventos.
 */

// Aguarda o DOM estar pronto
window.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializa referências do DOM
    UI.initElements();

    // 2. Popula os selects dinâmicos
    UI.populateModes();
    UI.populateRoutes();

    // 3. Event Listeners

    // Calcular ao enviar o formulário
    if (UI.elements.form) {
        UI.elements.form.addEventListener('submit', (e) => {
            e.preventDefault();

            const distance = parseFloat(UI.elements.distanceInput.value);
            const mode = UI.elements.modeSelect.value;

            if (isNaN(distance) || distance <= 0) {
                alert('Por favor, insira uma distância válida.');
                return;
            }

            const emission = Calculator.calculateTripEmission(distance, mode);
            const trees = Calculator.treesEquivalent(emission);

            UI.showResult(emission, trees);
        });
    }

    // Preencher distância ao selecionar rota pré-definida
    if (UI.elements.routeSelect) {
        UI.elements.routeSelect.addEventListener('change', (e) => {
            const distance = e.target.value;
            if (distance) {
                UI.setDistance(distance);
            }
        });
    }

    console.log('Carbon Calculator Initialized');
});
