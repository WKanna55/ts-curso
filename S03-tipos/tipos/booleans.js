"use strict";
(function () {
    var isSuperman = true;
    var isBatman = false;
    console.log(isSuperman);
    console.log({ isBatman: isBatman }); // tecnica para ver el nombre de la variable + su valor
    // ---
    isSuperman = true && false; // funciona
    // isSuperman = ( isBatman ) ? 'XYC' : 'ABC'; // error por ser string el retorno del ternario
    isSuperman = (isBatman) ? true : false;
    console.log({ isSuperman: isSuperman });
})();
