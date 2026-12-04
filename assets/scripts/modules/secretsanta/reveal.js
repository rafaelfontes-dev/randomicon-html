import { decryptWithPassword } from "../../lib/cryptic.js";

const cipherInput   = document.getElementById("secretsanta-decrypt-text-cipher");
const passwordInput = document.getElementById("secretsanta-decrypt-text-password");
const decryptBtn    = document.getElementById("secretsanta-decrypt-button");
const nameOutput    = document.getElementById("secretsanta-decrypt-text-output");

function getCipher() {
    return String( cipherInput.value ).trim();
}

function getPassword() {
    return String( passwordInput.value ).trim();
}

function initEventListeners() {

    decryptBtn.addEventListener( "mouseover", (event) => {
        event.target.disabled =
            ( getCipher() == "" ) || ( getPassword() == "" );
    } );

    decryptBtn.addEventListener( "click", () => {
        nameOutput.value = "";
        decryptWithPassword( getCipher(), getPassword() ).then( (data) => {
            nameOutput.value = data;
            nameOutput.style.color = "darkgreen";
        } ).catch( (e) => {
            console.log(e);
            nameOutput.value = "Nome criptografado ou senha inválida!";
            nameOutput.style.color = "red";
        } );
    } );

}

export const ssRevealScript = {
    init : initEventListeners,
}