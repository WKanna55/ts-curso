(()=>{ // para que ts eentienda que son archivos independientes

    let isSuperman: boolean = true;
    let isBatman: boolean = false;

    console.log(isSuperman);
    console.log({isBatman}); // tecnica para ver el nombre de la variable + su valor
    
    // ---

    isSuperman = true && false; // funciona

    // isSuperman = ( isBatman ) ? 'XYC' : 'ABC'; // error por ser string el retorno del ternario

    isSuperman = ( isBatman ) ? true : false; 

    console.log({isSuperman});
})()