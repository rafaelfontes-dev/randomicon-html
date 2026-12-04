import { encryptWithPassword } from "../../lib/cryptic.js";
import { createInteractiveListItem, getInteractiveListValues } from "../../lib/dynelems.js";
import { getRandomInt } from "../../lib/randomic.js";
import { range } from "../../lib/utils.js";

const namestoShuffleListElement     = document.getElementById("secretsanta-to-shuffle-list");
const secretSantaListElement        = document.getElementById("secretsanta-shuffled-list");

const shufflerPassword              = document.getElementById("secretsanta-input-password");
const shuffleBtn                 = document.getElementById("secretsanta-button-shuffle");

const singleShufflesCheckbox        = document.getElementById("secretsanta-checkbox-one-at-a-time");
const showSecretsCheckbox           = document.getElementById("secretsanta-checkbox-show-secret-names");

let namesToShuffle                = [];
let availableNameIndex            = [];
let shuffledNameIndex             = [];
let encryptedShuffledNames        = [];

let clearSecretSantaListFlag        = true;
let shuffleNamesAgainFlag           = true;

function getShufflerPasswordValue() {
    return shufflerPassword.value;
}

function onlyOneShuffleAtATime() {
    return singleShufflesCheckbox.checked;
}

function showSecretNamesOnList() {
    return showSecretsCheckbox.checked;
}

function clearSecretSantaListElement() {
    secretSantaListElement.innerHTML = "";
    clearSecretSantaListFlag = false;
    shuffleNamesAgainFlag = true;
}

function updateShuffleBtnEnabling() {
    
    const thereIsEnoughNamesToShuffle = () => {
        const names = getInteractiveListValues( namestoShuffleListElement );
        return names.length > 1;
    }

    const thereIsOnlyNonEmptyNamesToShuffle = () => {
        const names = getInteractiveListValues( namestoShuffleListElement );
        for( let i = 0; i < names.length; i++ ){
            if( String( names.at(i) ).trim() == "" ){
                return false;
            }
        }
        return true;
    }

    const thereIsOnlyUniqueNamesToShuffle = () => {
        let names = getInteractiveListValues( namestoShuffleListElement );
        names = names.map( name => {
            return String(name).toUpperCase()
        } );
        for( let i = 0; i < names.length; i++ ){
            for( let j = i+1; j < names.length; j++ ){
                if( names.at(i) == names.at(j) ){
                    return false;
                }
            }
        }
        return true;
    }
    
    shuffleBtn.disabled =
        !thereIsEnoughNamesToShuffle() ||
        !thereIsOnlyNonEmptyNamesToShuffle() ||
        !thereIsOnlyUniqueNamesToShuffle() ||
        ( String( shufflerPassword.value ).trim() == "" );
}

function drawOneShuffledName() {

    let rnd, rndNameIndex;
    const i = shuffledNameIndex.length;     // começa em 0 inicialmente, e cresce até o tamanho do array de nomes inseridos

    do {
        rnd = getRandomInt( 0, availableNameIndex.length - 1 );
        rndNameIndex = availableNameIndex.at( rnd );
    } while( ( namesToShuffle.at(rndNameIndex) == namesToShuffle.at(i) ) && ( i < ( namesToShuffle.length - 1 ) ) );

    shuffledNameIndex.push( rndNameIndex );

    availableNameIndex.splice( rnd, 1 );
}

async function shuffleNameArrays() {

    shuffleNamesAgainFlag = false;
    
    let shuffledOk;
    do {
        shuffledOk = true;

        namesToShuffle          = getInteractiveListValues( namestoShuffleListElement );
        availableNameIndex      = range( 0, namesToShuffle.length - 1 );
        shuffledNameIndex       = [];
        encryptedShuffledNames  = [];

        for( let i = 0; i < namesToShuffle.length; i++ ) {
            drawOneShuffledName();

            if( namesToShuffle.at(i) == namesToShuffle.at( shuffledNameIndex.at(i) ) ){
                shuffledOk = false;
                break;
            }
        }

    } while( !shuffledOk );

    await encryptShuffledNames();   // esperar a criptografia dos nomes é de suma importância!

    console.log(
        shuffledNameIndex.map( (index) => {
            return namesToShuffle.at( index );
        } )
    );
}

async function encryptShuffledNames() {
    const password = getShufflerPasswordValue();
    for( let i = 0; i < namesToShuffle.length; i++ ){
        let encrypted = await encryptWithPassword( namesToShuffle.at( shuffledNameIndex.at(i) ), password );
        encryptedShuffledNames.push( encrypted );
    }
}

function putShuffledNamesOnListElement() {

    let listElementItemCount = secretSantaListElement.getElementsByClassName("secretsanta-shuffled-entry").length;

    const remainingNamesCount =
        shuffledNameIndex.length - listElementItemCount;

    const putListElement = async () => {
        const listItem = document.createElement("div");
        listItem.className = "secretsanta-shuffled-entry";

        const participantNameElem = document.createElement("span");
        participantNameElem.textContent = namesToShuffle.at(listElementItemCount);
        participantNameElem.className = "secretsanta-shuffled-entry-participant";
        listItem.appendChild(participantNameElem);

        const arrowSymbol = document.createElement("span");
        arrowSymbol.textContent = "→";
        arrowSymbol.className = "secretsanta-shuffled-entry-arrow";
        listItem.appendChild(arrowSymbol);

        const secretNameElem = document.createElement("button");
        secretNameElem.className = "secretsanta-shuffled-entry-secretname";
        secretNameElem.title = "Clique para copiar o texto";

        secretNameElem.addEventListener( "click", (event) => {
            async function copyText(text) {
                try {
                    await navigator.clipboard.writeText(text);
                    event.target.title = "Texto copiado!";
                    console.log("Texto copiado!");
                } catch (err) {
                    console.log("Falha ao copiar texto: ", err);
                }
            }

            copyText( event.target.textContent );
        } );

        secretNameElem.addEventListener( "mouseleave", (event) => {
            event.target.title = "Clique para copiar o texto";
        } );

        let secretText;
        secretText = encryptedShuffledNames.at( listElementItemCount );

        if( showSecretNamesOnList() ){
            secretNameElem.textContent = namesToShuffle.at( shuffledNameIndex.at(listElementItemCount) );
        } else {
            secretNameElem.textContent = secretText;
            console.log( secretText )
        }

        listItem.appendChild(secretNameElem);

        secretSantaListElement.appendChild(listItem);
    };

    if( remainingNamesCount > 0 ){
        if( onlyOneShuffleAtATime() ) {
            putListElement();
        } else {
            for( let i = 0; i < remainingNamesCount; i++ ){
                putListElement();
                listElementItemCount++;
            }
        }
    }
}

function initMainShuffleBtnDisablingTriggers() {

    updateShuffleBtnEnabling();

    shufflerPassword.addEventListener( "change", (event) => {
        updateShuffleBtnEnabling();
        clearSecretSantaListFlag = true;
    } );

    namestoShuffleListElement.addEventListener( "change", () => {
        updateShuffleBtnEnabling();
        clearSecretSantaListFlag = true;
    } );

    shuffleBtn.addEventListener( "mouseover", () => {
        updateShuffleBtnEnabling();
    } );
}

function initButtons() {

    const addItemBtn                 = document.getElementById("secretsanta-button-add-item");
    const clearNameListBtn           = document.getElementById("secretsanta-button-clear-participants");
    const clearShuffledNameListBtn   = document.getElementById("secretsanta-button-clear-shuffle");

    initMainShuffleBtnDisablingTriggers();

    addItemBtn.addEventListener( "click", () => {
        const listElem = createInteractiveListItem();
        namestoShuffleListElement.appendChild(listElem);

        clearSecretSantaListFlag = true;
    } );

    shuffleBtn.addEventListener( "click", () => {
        
        if( clearSecretSantaListFlag ){
            clearSecretSantaListElement();
        }
        if( shuffleNamesAgainFlag ){
            shuffleNameArrays().then( () => {
                putShuffledNamesOnListElement();
            } );
        } else {
            putShuffledNamesOnListElement();
        }

    } );

    clearNameListBtn.addEventListener( "click", () => {
        namestoShuffleListElement.innerHTML = "";
        updateShuffleBtnEnabling();

        shuffleNamesAgainFlag       = true;
        clearSecretSantaListFlag    = true;
    } );

    clearShuffledNameListBtn.addEventListener( "click", () => {
        clearSecretSantaListElement();
    } );

}

function initOtherEventListeners() {
    showSecretsCheckbox.addEventListener( "change", (event) => {
        const shuffledEntriesSecrets    = secretSantaListElement.getElementsByClassName("secretsanta-shuffled-entry-secretname");
        let listElementItemCount        = shuffledEntriesSecrets.length;

        if( event.target.checked ){
            for( let i = 0; i < listElementItemCount; i++ ){
                shuffledEntriesSecrets.item(i).textContent = namesToShuffle.at( shuffledNameIndex.at(i) );
            }
        } else {
            for( let i = 0; i < listElementItemCount; i++ ){
                shuffledEntriesSecrets.item(i).textContent = encryptedShuffledNames.at(i);
            }
        }
    } );
}

function initEventListeners() {

    initButtons();
    initOtherEventListeners();

}

export const ssShuffleScript = {
    init : initEventListeners,
}