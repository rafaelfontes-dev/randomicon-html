const switchFunctionalityBtns = [];

const functionalityDivs = document.getElementsByClassName( "functionality-section" );

const numFunctionalities = functionalityDivs.length;

function initNavigationButtons() {

    for( let i = 0; i < numFunctionalities; i++ ) {
        switchFunctionalityBtns.push(
            document.getElementById( "btn-show-functionality-section-" + (i+1) )
        );

        switchFunctionalityBtns[i].addEventListener( "click", () => {

            let divElement = null;

            for( let j = 0; j < numFunctionalities; j++ ){

                divElement = functionalityDivs.item( j );
                if( i == j ){
                    divElement.style.display = "flex";
                    localStorage.setItem( "iLastVisitedRndFunc", i );
                } else {
                    divElement.style.display = "none";
                }

            }

        } );
    }

}

function initInsideNavigationOfElements() {
    //document.getElementsByClassName("functionality-dynamic-subsection");

    for( let i = 0; i < numFunctionalities; i++ ) {

        let funcSubsections =
            functionalityDivs.item(i).getElementsByClassName("functionality-dynamic-subsection");

        let subsectionCount = funcSubsections.length;

        if( subsectionCount > 0 ){

            for( let j = 0; j < subsectionCount; j++ ) {
                if( j == 0 ){
                    funcSubsections.item(j).style.display = "flex";
                } else {
                    funcSubsections.item(j).style.display = "none";
                }
            }

            let modeBar = 
                functionalityDivs.item(i).getElementsByClassName("functionality-mode-bar");
            
            if( modeBar.length == 1 ) {

                let modeBarChoices = modeBar.item(0).getElementsByClassName("functionality-mode-choice");
                let modeChoiceCount = modeBarChoices.length;

                for( let iMode = 0; iMode < modeChoiceCount; iMode++ ) {

                    let actualBarChoice = modeBarChoices.item(iMode);

                    if( iMode == 0 ) { actualBarChoice.checked = true; }

                    actualBarChoice.addEventListener( "click", () => {

                        if( iMode < funcSubsections.length ) {
                            let subsection = null;
                            for( let iSub = 0; iSub < subsectionCount; iSub++ ){
                                subsection = funcSubsections.item( iSub );
                                if( iSub == iMode ){
                                    subsection.style.display = "flex";
                                } else {
                                    subsection.style.display = "none";
                                }
                            }
                        }

                    } );

                }

            }

        }
        
    }
}

function initNavigationScripts() {
    initNavigationButtons();
    initInsideNavigationOfElements();

    // Ao recarregar a paǵina, volta para a última funcionalidade aberta pelo navegador
    const iLastVisitedRndFunc = localStorage.getItem( "iLastVisitedRndFunc" ) ?? 0;
    document.getElementsByClassName("functionality-section").item(parseInt(iLastVisitedRndFunc) ).style.display = "flex";
}

export const navigationScript = {
   init : initNavigationScripts, 
}