"use strict";
(function () {
    // Never
    // funcion quee va a terminnar con un error
    // never != undefined o void
    var abc = function (message) {
        throw new Error(message); // con esto ya no nos da error never y el codigo fallara siempre
    };
    abc('Ayuda!');
    // ---
    var error = function (message) {
        if (false) { // con eesto hacemos que la funcion tenga un punto alcanzable(no de error)
            throw new Error(message);
        }
        return 1;
    };
    error('Ayuda!');
})();
