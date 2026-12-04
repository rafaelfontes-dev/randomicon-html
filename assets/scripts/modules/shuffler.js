import { getRandomIntArray } from "../lib/randomic.js";
import { createInteractiveListItem, getInteractiveListValues } from "../lib/dynelems.js";

const   interactiveListElement =
            document.getElementById( "shuffler-value-list" ),
        shufflerShuffledListElement =
            document.getElementById( "shuffler-shuffled-value-list" ),
        shufflerCheckboxDrawOneAtATime =
            document.getElementById( "shuffler-one-at-a-time" );

const   shuffledValuesArray = [];

let     rndListIndexOrder   = [],
        currentRndItemIndex = 0,
        clearShuffledListFlag = false;

function clearShuffledList() {
    
    shufflerShuffledListElement.innerHTML = ""

    clearShuffledListFlag = false;

    shuffledValuesArray.length = 0;
    rndListIndexOrder.length = 0;
    currentRndItemIndex = 0;

}

function shuffleOneAtATime() {
    return shufflerCheckboxDrawOneAtATime.checked;
}

function initEventListeners() {

    interactiveListElement.addEventListener( "change", (event) => {

        clearShuffledListFlag = true;

    } );

    shufflerCheckboxDrawOneAtATime.addEventListener( "change", (event) => {

        if( event.target.checked ) {
            clearShuffledListFlag = true;
        }

    } );

    document.getElementById("shuffler-button-add-item").addEventListener( "click", () => {
        
        const newListItem = createInteractiveListItem();

        newListItem.getElementsByClassName("suffler-item-text-content").item(0)
        .addEventListener( "change", ( event ) => {
            
            // qualquer mudança de valores da lista interativa obriga limpar a lista
            // sorteada

            clearShuffledListFlag = true;
            
        } );

        interactiveListElement.appendChild( newListItem );
    } );

    document.getElementById("shuffler-button-clear").addEventListener( "click", () => {

        // este botão apaga a lista interativa inteira

        interactiveListElement.innerHTML = "";
        listItems.length = 0;

    } );

    document.getElementById("shuffler-button-shuffle").addEventListener( "click", () => {

        // este botão é responsável por mostrar os itens da lista sorteada

        if( clearShuffledListFlag ) {

            // limpa a lista sorteada se já estava marcado para fazer isso

            clearShuffledList();

        }

        const listItemElements = getInteractiveListValues( interactiveListElement );

        const addValueToShuffledList = ( indexFromShuffledArray ) => {
            
            // uma função local que adiciona um elemento HTML na lista de valores sorteados
            // utilizando um index do array interno 'rndListIndexOrder', onde abriga a ordem
            // aleatória que os elementos da lista sorteada terá

            const newListItem = document.createElement("li");
            const listValue = listItemElements.at(
                rndListIndexOrder.at( indexFromShuffledArray )
            );
            newListItem.textContent = listValue;

            shuffledValuesArray.push( listValue );
        
            shufflerShuffledListElement.appendChild( newListItem );
        };

        if( listItemElements.length > 0 ) {

            if( shuffleOneAtATime() ) {

                if( rndListIndexOrder.length < 1 ) {

                    rndListIndexOrder = getRandomIntArray(0, listItemElements.length - 1);

                }

                if( currentRndItemIndex < listItemElements.length ) {
                    
                    addValueToShuffledList( currentRndItemIndex );

                    currentRndItemIndex++;
                }

            } else {

                shufflerShuffledListElement.innerHTML = "";

                rndListIndexOrder = getRandomIntArray(0, listItemElements.length - 1);

                for( let i = 0; i < listItemElements.length; i++ ) {
                    addValueToShuffledList( i );
                }

            }
        }

    } );

    document.getElementById("shuffler-button-clear-shuffle").addEventListener( "click", () => {

        // limpa todos os elementos HTML da lista sorteada

        clearShuffledList();

    } );

}

export const shufflerScript = {
    init : initEventListeners,
};