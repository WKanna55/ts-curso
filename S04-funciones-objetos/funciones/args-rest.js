"use strict";
(function () {
    var fullName = function (firstName) {
        var restArgs = []; // capturar todos los demas argumentos sin especificar cuales son, solo su tipo
        for (var _i = 1 // capturar todos los demas argumentos sin especificar cuales son, solo su tipo
        ; _i < arguments.length // capturar todos los demas argumentos sin especificar cuales son, solo su tipo
        ; _i++ // capturar todos los demas argumentos sin especificar cuales son, solo su tipo
        ) {
            restArgs[_i - 1] = arguments[_i]; // capturar todos los demas argumentos sin especificar cuales son, solo su tipo
        }
        return "".concat(firstName, " ").concat(restArgs.join(' '));
    };
    var name = fullName('Tony', 'Superman', 'Clark', 'Kenth');
    console.log(name);
})();
