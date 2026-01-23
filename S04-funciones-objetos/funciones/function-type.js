"use strict";
(function () {
    var addNumbers = function (a, b) { return a + b; };
    var greet = function (name) { return "Hola ".concat(name); };
    var saveTheWorld = function () { return "El mundo esta salvado"; };
    var myFunction; // any
    // let myFunction: Function; // para aceptar solo funciones
    //! let myFunction: (y: number, z: number) => number; // se puede tipar igual que addNumbers
    //! let myFunction: (x: string) => string; // se puede tipar igual que greet
    //! let myFunction: () => string; // se puede tipar igual que saveTheWorld
    //! myFunction = 10;
    //! console.log(myFunction);
    myFunction = addNumbers; // sin parentesis para no ejecutar la funcion
    console.log(myFunction(1, 2));
    myFunction = greet;
    console.log(myFunction('Steve'));
    myFunction = saveTheWorld;
    console.log(myFunction());
})();
