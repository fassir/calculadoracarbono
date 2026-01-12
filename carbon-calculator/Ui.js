/**
 * Ui.js
 * Manipulação do DOM e atualizações de interface.
 */

const UI = {
    elements: {
        form: null,
        distanceInput: null,
        modeSelect: null,
        resultContainer: null,
        emissionValue: null,
        treesValue: null,
        routeSelect: null
    },

    /**
     * Inicializa os seletores de elementos do DOM.
     * Deve ser chamado após o carregamento do DOM.
     */
    initElements: function () {
        this.elements.form = document.getElementById('calculator-form');
        this.elements.distanceInput = document.getElementById('distance');
        this.elements.modeSelect = document.getElementById('transport-mode');
        this.elements.resultContainer = document.getElementById('result-container');
        this.elements.emissionValue = document.getElementById('emission-value');
        this.elements.treesValue = document.getElementById('trees-value');
        this.elements.routeSelect = document.getElementById('predefined-route');
    },

    /**
     * Preenche o select de modos de transporte com base nas constantes.
     */
    populateModes: function () {
        const select = this.elements.modeSelect;
        if (!select) return;

        select.innerHTML = ''; // Limpa opções existentes

        Object.keys(CO2_CONSTANTS.EMISSION_FACTORS).forEach(key => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = CO2_CONSTANTS.MODES_LABELS[key] || key;
            select.appendChild(option);
        });
    },

    /**
     * Preenche o select de rotas pré-definidas.
     */
    populateRoutes: function () {
        const select = this.elements.routeSelect;
        if (!select || !ROUTES_DATA.popularRoutes) return;

        // Opção padrão vazia
        const defaultOption = document.createElement('option');
        defaultOption.value = "";
        defaultOption.textContent = "Selecione uma rota comum (Opcional)";
        select.appendChild(defaultOption);

        ROUTES_DATA.popularRoutes.forEach(route => {
            const option = document.createElement('option');
            option.value = route.distance;
            option.textContent = `${route.name} (${route.distance} km)`;
            select.appendChild(option);
        });
    },

    /**
     * Exibe o resultado da emissão na tela.
     * @param {number} emission - Valor da emissão.
     * @param {number} trees - Equivalente em árvores.
     */
    showResult: function (emission, trees) {
        if (this.elements.emissionValue) {
            this.elements.emissionValue.textContent = Calculator.formatEmission(emission);
        }
        if (this.elements.treesValue) {
            this.elements.treesValue.textContent = trees;
        }

        if (this.elements.resultContainer) {
            this.elements.resultContainer.classList.remove('hidden');
            this.elements.resultContainer.classList.add('fade-in');
        }
    },

    /**
     * Define o valor da distância no input.
     * @param {number} value 
     */
    setDistance: function (value) {
        if (this.elements.distanceInput) {
            this.elements.distanceInput.value = value;
        }
    }
};
