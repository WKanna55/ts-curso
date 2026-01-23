"use strict";
(function () {
    // son argumentos que si o si deben ir en la funcion
    var fullName = function (firstName, lastName // esto es una tuberia para aceptar mas de un tipo de variable
    ) {
        if (!firstName) { // en este caso seria util si es opcional el argumento
            throw new Error('Nombre requerido');
        }
        return "".concat(firstName, " ").concat(lastName);
    };
    var name = fullName('Tony', 'Stark'); // ambos argumentos son obligatorios,
})();
