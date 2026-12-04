import { ssRevealScript }   from "./secretsanta/reveal.js";
import { ssShuffleScript }  from "./secretsanta/shuffle.js";

function initEventListeners() {
    ssRevealScript.init();
    ssShuffleScript.init();
}

export const secretsantaScript = {
    init : initEventListeners,
};