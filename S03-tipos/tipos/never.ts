(()=>{
    // Never
    // funcion quee va a terminnar con un error
    // never != undefined o void

    const abc = ( message: string ):never => { // error, la funcion never no debe terminar exitosamente
        throw new Error(message); // con esto ya no nos da error never y el codigo fallara siempre
    }

    abc('Ayuda!');

    // ---

    const error = ( message: string ):(never|number) => { // si queremos devolver podemos fusionar tipos de retorno
        if(false){ // con eesto hacemos que la funcion tenga un punto alcanzable(no de error)
            throw new Error(message);
        }
        return 1;
    }

    error('Ayuda!');

})()