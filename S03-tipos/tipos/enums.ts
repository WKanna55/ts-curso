(() => {
    // enumeraciones
    // objetivo: trabajar con valores limitados con sentido (semantico) para ser facilemente de leer por nosotros

    enum AudioLevel {
        min, // 0
        medium, // 1
        // max // 2
        max = 10 // en aca definimos exactamente 10, el medium no es el promedio seiguira siendo 1
    }

    let currentAudio = AudioLevel.medium;

    console.log(currentAudio);
    console.log(AudioLevel); // objeto
    

})()