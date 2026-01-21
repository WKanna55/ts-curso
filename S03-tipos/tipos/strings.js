"use strict";
(function () {
    var _a;
    var batman = 'Batman'; // es bastante usado por convencion linters (ESLint, prettier)
    var linternaVerde = "Linterna Verde"; // solo si dentro del texto se usara '
    var volcanNegro = "H\u00E9roe: Volcan Negro"; // para interpolacion de strings
    var abc = 123;
    console.log("I'm ".concat(batman, ", ").concat(abc));
    console.log(batman.toUpperCase());
    // --- ts no siempre nos dice los errores
    // console.log(batman[10].toUpperCase()); // batman no tiene mas de 6 caracteres sale error aunque en js igual compila
    console.log(((_a = batman[10]) === null || _a === void 0 ? void 0 : _a.toUpperCase()) || 'No esta presente'); // aca si nos permite por el nullchek ? y el condicional or ||
})();
