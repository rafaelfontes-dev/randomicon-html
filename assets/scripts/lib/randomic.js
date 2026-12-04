import { range } from "./utils.js"

export function getRandomInt( min, max ) {

    // nota: resultado inclui tanto o número mínimo como o máximo!

    min = Math.trunc( min );
    max = Math.trunc( max );

    if( min > max ){
        let aux = max; max = min; min = aux;
    }

    let valuesDiff = Math.abs( max - min );

    let rndBuffer = new Uint32Array( 1 );

    // abaixo, um método conhecido por garantir menos previsibilidade
    // do que o Math.random()

    crypto.getRandomValues( rndBuffer );

    let rndAddition = rndBuffer[0] % ( valuesDiff + 1 );

    return min + rndAddition;

}

export function getRandomBool() {

    return getRandomInt(0,1) == 1;

}

export function getRandomIntArray( min, max ) {

    min = Math.trunc( min );
    max = Math.trunc( max );

    if( min > max ){
        let aux = max; max = min; min = aux;
    }

    const availableValues = range( min, max );
    const rangeSize = availableValues.length; // Math.abs( max - min + 1 );

    const array = [];
    let rnd = 0;

    for( let i = 0; i < rangeSize; i++ ) {
        
        rnd = getRandomInt( 0, availableValues.length - 1 );
        array.push( availableValues.at(rnd) );
        availableValues.splice( rnd, 1 );

    }

    return array;

}

export function getRandomValueOfArray( array ) {
    return array.at( getRandomInt( 0, array.length - 1 ) );
}