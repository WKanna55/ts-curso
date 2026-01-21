"use strict";
(function () {
    var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // tipo number[] 
    // const numbers: number[] = [1,2,3,4,5,6,7,8,9,10] // tipo number[] 
    // las llaves cuadradas [] indican que es un arreglo, una tupla , un trio, cuarteto, etc
    // pero usualemente eees un arreglo
    var numberString = [1, 2, 3, 4, 5, '6', 7, 8, 9, 10]; // tipo (string | number)[]
    // numberString.push(true); // esto no se puede hacer ya que la infereeencia es numbeer y string nomas
    // ---
    var villanos = ['Omega rojo', 'Dormammu', 'Duende verde'];
    // ts tambien infiere los tipos de datos queee regresan ciertas funciones
    villanos.forEach(function (v) { return console.log(v.toUpperCase()); }); // recibe unn callback que recibe un string ya que nuestro arreglo es un string
})();
