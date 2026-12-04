import { getRandomInt } from "../lib/randomic.js";
import { range } from "../lib/utils.js"

const drawnNumbers = [];
let availableNumbers = [];

const
    resultElement = document.getElementById(
        "randgen-result-value" ),

    valueRepeatCheckElement = document.getElementById(
        "randgen-can-repeat" ),

    minValueElement = document.getElementById(
        "randgen-min-input" ),

    maxValueElement = document.getElementById(
        "randgen-max-input" ),

    valueHistoryListElement = document.getElementById(
        "randgen-history-value-list" ),

    historySettingsDivElement = document.getElementById(
        "randgen-history-hidden-settings" ),

    historyValueSeparatorElement = document.getElementById(
        "randgen-history-value-separator" ),

    historyUseSpaceSeparatorElement = document.getElementById(
        "randgen-history-use-spaces" );

let clearHistoryFlag = false;

function canDrawRepeatedNumbers() { return valueRepeatCheckElement.checked; }

function getMinValueInputForDraw() { return parseInt( minValueElement.value ); }

function getMaxValueInputForDraw() { return parseInt( maxValueElement.value ); }

function fillAvailableNumbersWithinRange() {

    let min = getMinValueInputForDraw(),
        max = getMaxValueInputForDraw();

    availableNumbers = range( min, max );
}

function clearHistoryValues() {

    valueHistoryListElement.innerHTML = "";
    drawnNumbers.length = 0;

    clearHistoryFlag = false;

    fillAvailableNumbersWithinRange();

}

// ===== Randomic functions

function drawAndShowRandomNumber() {
    
    if( clearHistoryFlag ){ clearHistoryValues(); }

    if( drawnNumbers.length == 0 ) {

        // se a lista de números sorteados está vazia, garante-se a lista
        // completa de números disponíveis para se adquirir no sorteio

        fillAvailableNumbersWithinRange();
    }

    let rndIndex = getRandomInt( 0, availableNumbers.length - 1 );
    let rnd = availableNumbers.at( rndIndex );

    if( availableNumbers.length > 0 ) {     

        if( !canDrawRepeatedNumbers() ){

            // remove o número sorteado da lista de valores
            // disponíveis se não for permitido repetição

            availableNumbers.splice( rndIndex, 1 );
        }

        drawnNumbers.push( rnd );
        resultElement.textContent = rnd;

        resultElement.style.transition = "none";
        resultElement.style.opacity = 0;

        setTimeout( () => {
            resultElement.style.transition = "opacity 100ms ease-in-out";
            resultElement.style.opacity = 1;
        }, 100 );
        
        let numSeparator = historyValueSeparatorElement.value;
        let useSpaceSeparator = historyUseSpaceSeparatorElement.checked;

        valueHistoryListElement.textContent +=
        ( resultElement.textContent + numSeparator + ( useSpaceSeparator ? " " : "" ) );
    }

}

function initEventListeners() {

    valueRepeatCheckElement.addEventListener( "change", (event) => {

        // se o checkbox de "Permitir repetição?" for desmarcado, limpa o histórico para
        // evitar conflitos!

        if( !event.target.checked ){
            clearHistoryFlag = true;
        }

        fillAvailableNumbersWithinRange();
    } );

    minValueElement.addEventListener( "change", (event) => {

        // qualquer mudança de valor deste campo limpa o histórico, caso esteja marcado
        // que ele não permita repetição

        fillAvailableNumbersWithinRange();

        if( !canDrawRepeatedNumbers() ){
            clearHistoryFlag = true;
        }
    } );

    maxValueElement.addEventListener( "change", (event) => {

        // qualquer mudança de valor deste campo limpa o histórico, caso esteja marcado
        // que ele não permita repetição

        fillAvailableNumbersWithinRange();

        if( !canDrawRepeatedNumbers() ){
            clearHistoryFlag = true;
        }
    } );

    document.getElementById("randgen-button-clearhist").addEventListener( "click", () => {
        clearHistoryValues();
    } );

    document.getElementById("randgen-button-showsettings").addEventListener( "click", () => {
        let vis = historySettingsDivElement.style.visibility;

        historySettingsDivElement.style.visibility =
        ( vis === "visible" ? "hidden" : "visible" );
    } );

    document.getElementById("randgen-button-draw-number").addEventListener( "click", () => {
        drawAndShowRandomNumber();    
    } );

    document.getElementById("randgen-button-draw-sequence").addEventListener( "click", () => {

        // button function; it draws N numbers, from 'min' to 'max', and
        // inserts the results into the history of values

        let minValue = getMinValueInputForDraw();
        let maxValue = getMaxValueInputForDraw();

        const valueRange = Math.abs( maxValue - minValue ) + 1;

        if( !canDrawRepeatedNumbers() && ( drawnNumbers.length >= valueRange ) ){
            clearHistoryValues();
        }

        for( let i = 0; i < valueRange; i++ ){
            drawAndShowRandomNumber();
        }

    } );

}

export const randgenScript = {
    init : initEventListeners,
}