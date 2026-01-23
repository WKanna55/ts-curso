"use strict";
(function () {
    // son argumentos que pueden ir o no
    var fullName = function (firstName, lastName // al poner "?" indicamos que es opcional, ademas los args opcionales deben ir al final de la fucion
    ) {
        return "".concat(firstName, " ").concat(lastName || 'no lastname');
    };
    var name = fullName('Tony'); // solo un arg obligatorio
    console.log(name);
})();
