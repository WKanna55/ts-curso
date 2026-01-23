(() => {
    // son argumentos que pueden ir o no
    const fullName = ( 
        firstName: string, 
        lastName?: string // al poner "?" indicamos que es opcional, ademas los args opcionales deben ir al final de la fucion
    ) : string => { // en este caso si no ponemos ningun tipo a los argumentos nos sale error indicando que tiene tipo any, lo cual no es recomendado en typescript
        return `${firstName} ${lastName || 'no lastname'}`;
    }

    const name = fullName('Tony'); // solo un arg obligatorio

    console.log(name);
    

})()