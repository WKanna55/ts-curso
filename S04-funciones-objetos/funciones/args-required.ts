(() => {
    // son argumentos que si o si deben ir en la funcion
    const fullName = ( 
        firstName: string, 
        lastName: (string | boolean) // esto es una tuberia para aceptar mas de un tipo de variable
    ) : string => { // en este caso si no ponemos ningun tipo a los argumentos nos sale error indicando que tiene tipo any, lo cual no es recomendado en typescript

        if (!firstName) { // en este caso seria util si es opcional el argumento
            throw new Error('Nombre requerido');
        }
        
        return `${firstName} ${lastName}`;
    }

    const name = fullName('Tony', 'Stark'); // ambos argumentos son obligatorios,

})()