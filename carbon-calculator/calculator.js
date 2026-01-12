/**
 * calculator.js
 * Lógica pura de cálculos.
 */

// Objeto global para encapsular as funções de cálculo
const Calculator = {
    /**
     * Calcula a emissão total de CO2 para uma viagem.
     * @param {number} distance - Distância em km.
     * @param {string} mode - Modo de transporte (chave em CO2_CONSTANTS.EMISSION_FACTORS).
     * @returns {number} Emissão em kg de CO2.
     */
    calculateTripEmission: function (distance, mode) {
        if (!distance || distance < 0) return 0;

        const factor = CO2_CONSTANTS.EMISSION_FACTORS[mode];
        if (!factor) {
            console.error(`Modo de transporte inválido: ${mode}`);
            return 0;
        }

        return distance * factor;
    },

    /**
     * Formata o valor da emissão para exibição.
     * @param {number} value - Valor em kg CO2.
     * @returns {string} Valor formatado com 2 casas decimais.
     */
    formatEmission: function (value) {
        return value.toFixed(2);
    },

    /**
     * Compara a emissão escolhida com a de uma árvore.
     * (Considerando que uma árvore absorve aprox. 22kg de CO2 por ano)
     * @param {number} emission - Emissão em kg CO2.
     * @returns {number} Número de árvores/ano equivalentes.
     */
    treesEquivalent: function (emission) {
        const TREE_ABSORPTION_PER_YEAR = 22;
        return (emission / TREE_ABSORPTION_PER_YEAR).toFixed(1);
    }
};
