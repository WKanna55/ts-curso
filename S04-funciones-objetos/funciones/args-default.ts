(() => {
    // son argumentos que si no se ponen usan un valor por defecto
    const fullName = ( 
        firstName: string, 
        lastName?: string,
        upper: boolean = false, // al ponerle default el error de opcinales al final desaparece
    ) : string => { // en este caso si no ponemos ningun tipo a los argumentos nos sale error indicando que tiene tipo any, lo cual no es recomendado en typescript
        if (upper) {
            return `${firstName} ${lastName || 'no lastname'}`.toUpperCase();
        }
        return `${firstName} ${lastName || 'no lastname'}`;
    }

    const name = fullName('Tony', 'Stark', true); 

    console.log(name);
    

})()