(()=>{ //encapsula el codigo del archivo para que no choque con otros archivos

    const batman: string = 'Batman'; // es bastante usado por convencion linters (ESLint, prettier)
    const linternaVerde: string = "Linterna Verde"; // solo si dentro del texto se usara '
    const volcanNegro: string = `Héroe: Volcan Negro`; // para interpolacion de strings

    const abc = 123;

    console.log(`I'm ${batman}, ${abc}`);
    console.log(batman.toUpperCase());

    // --- ts no siempre nos dice los errores

    // console.log(batman[10].toUpperCase()); // batman no tiene mas de 6 caracteres sale error aunque en js igual compila

    console.log(batman[10]?.toUpperCase() || 'No esta presente'); // aca si nos permite por el nullchek ? y el condicional or ||
    

})()