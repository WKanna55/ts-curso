"use strict";
(function () {
    // let avengers;
    // console.log(avengers); // aparece undefine 
    // const villians: number = 20;
    // if (avengers < villians) {
    //     console.log('Estamos en problemas');
    // } else {
    //     console.log('Nos salvamos');
    // } // aca nos da nos salvamos al no inicializar "avengers"
    // --- solo por usar ts no siempre estara bien
    var avengers = 10;
    console.log(avengers);
    var villians = 20;
    if (avengers < villians) {
        console.log('Estamos en problemas');
    }
    else {
        console.log('Nos salvamos');
    }
    // avengers = 123;
    // avengers = Number('123'); // sin problemas
    avengers = Number('55A'); // devuelve NaN (not a number), pero NaN si es considerado un numero, asi que puede dar errores de logica
    console.log({ avengers: avengers }); // no da error een NaN
})();
