(() => {
    const fullName = (
        firstName: string, 
        ...restArgs: string[] // capturar todos los demas argumentos sin especificar cuales son, solo su tipo
    ): string => {
        return `${firstName} ${restArgs.join(' ')}`;
    }

    const name = fullName('Tony', 'Superman', 'Clark', 'Kenth'); 

    console.log(name);

})()