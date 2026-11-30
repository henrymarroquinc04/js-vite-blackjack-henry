/**
 * Obtener el valor de la carta
 * @param {String} carta Recibe una carta. Ejemplo '2D'
 * @returns {Number} Retorna el valor de la carta solicitada
 */
export const valorCarta = ( carta ) => {

    const valor = carta.substring(0, carta.length - 1);
    return ( isNaN( valor ) ) ? 
            ( valor === 'A' ) ? 11 : 10
            : valor * 1;
}