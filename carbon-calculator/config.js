/**
 * config.js
 * Armazena as constantes de emissão de CO2 e configurações globais.
 */

const CO2_CONSTANTS = {
    // Emissões em kg CO2 por km
    EMISSION_FACTORS: {
        car: 0.192,       // Carro médio a gasolina
        bus: 0.105,       // Ônibus urbano
        train: 0.041,     // Trem/Metrô
        plane: 0.255,     // Avião (voos domésticos/curtos)
        motorcycle: 0.103 // Motocicleta
    },
    
    // Labels para exibição na UI
    MODES_LABELS: {
        car: 'Carro (Gasolina)',
        bus: 'Ônibus',
        train: 'Trem / Metrô',
        plane: 'Avião',
        motorcycle: 'Moto'
    }
};
