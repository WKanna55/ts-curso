"use strict";
(function () {
    // siempre poner los tipos de dato, no dejar que ts siempre infiera
    // const a = 10; // ts indica a: 10 -> crea un nuevo "tipo" por asi decirlo que es 10
    // let b = 10; // ts indica b: number
    var a = 10;
    console.log(a);
    // let b: number; 
    // b = 10; // se puede asignar
    // b = 'hola mundo'; // error, no se puede asignar
    // let b; // si no indicamos number aca el tipo de dato es "any" 
    // b = 123;
    // let b: string;
    // function sayHello(msg) { // aca marca error ya que por el tsconfig tiene noexplicitany por defecto
    // function sayHello(msg: string) {
    //     console.log(msg);
    // }
})();
