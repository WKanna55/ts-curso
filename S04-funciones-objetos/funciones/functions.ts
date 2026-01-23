(() => {

    const hero: string = 'Flash';

    function returnName(): string { // funcion tradicional
        return hero;
    }

    const activateBatisignal = (): string => { // funcion flecha
        return 'Batiseñal activada';
    }

    console.log(typeof activateBatisignal);
    
    const heroName = returnName(); // ts siempre infnieere el tipo 

})()