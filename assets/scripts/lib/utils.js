// adquire um array de números que vai de N a M (ex. range(1,3) = [1, 2, 3])
export function range( start, end ) {
    let min = Math.trunc(Number(start)),
        max = Math.trunc(Number(end));

    if( min > max ){
        let aux = max;
        max = min;
        min = aux;
    }

    return Array.from( { length: max - min + 1 }, (_, i) => min + i );
}