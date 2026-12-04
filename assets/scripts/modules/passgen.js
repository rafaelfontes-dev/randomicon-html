import { pgEncrDecrScript }   from "./passgen/encr-decr.js";
import { pgGeneratorScript }  from "./passgen/generator.js";

function initEventListeners() {
    pgEncrDecrScript.init();
    pgGeneratorScript.init();
}

export const passgenScript = {
    init : initEventListeners,
}