import {deck} from '../index';

/**
 * 
 * @returns {String} Retorna una carta - Ejemplo: '2D'
 */
export const pedirCarta = () => {

    if ( deck.length === 0 ) {
        throw 'No hay cartas en el deck';
    }
    const carta = deck.pop();
    return carta;
}