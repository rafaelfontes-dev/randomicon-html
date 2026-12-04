const listItemTextInputClass = "shuffled-entry-text";

export function createInteractiveListItem() {
    const element       = document.createElement("div");
    element.className   = "shuffled-entry"

    const button        = document.createElement("button");
    button.className    = "shuffled-entry-button-item-remover";
    button.innerText    = "X";

    button.addEventListener( "click", ( event ) => {

        // se este botão for pressionado, deleta o elemento inteiro da lista interativa

        const parentDiv = event.currentTarget.parentElement;

        if( parentDiv ) { parentDiv.remove(); }

    } );

    const input         = document.createElement("input");
    input.type          = "text";
    input.className     = listItemTextInputClass;
    input.id            = input.className + "-" + Date.now();

    element.appendChild( button );
    element.appendChild( input );
    
    return element;
}

export function getInteractiveListValues( listElement ) {
    const values = [];
    if( listElement ){
        const listItems = listElement.getElementsByClassName( listItemTextInputClass );
        if( listItems ){
            for( let i = 0; i < listItems.length; i++ ){
                values.push( listItems.item(i).value );
            }
        }
    }
    return values;
}