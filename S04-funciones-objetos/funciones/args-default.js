"use strict";
(function () {
    // son argumentos que si no se ponen usan un valor por defecto
    var fullName = function (firstName, lastName, upper) {
        if (upper === void 0) { upper = false; }
        if (upper) {
            return "".concat(firstName, " ").concat(lastName || 'no lastname').toUpperCase();
        }
        return "".concat(firstName, " ").concat(lastName || 'no lastname');
    };
    var name = fullName('Tony', 'Stark', true);
    console.log(name);
})();
