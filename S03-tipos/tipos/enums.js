"use strict";
(function () {
    // enumeraciones
    // objetivo: trabajar con valores limitados con sentido (semantico) para ser facilemente de leer por nosotros
    var AudioLevel;
    (function (AudioLevel) {
        AudioLevel[AudioLevel["min"] = 0] = "min";
        AudioLevel[AudioLevel["medium"] = 1] = "medium";
        // max // 2
        AudioLevel[AudioLevel["max"] = 10] = "max"; // en aca definimos exactamente 10, el medium no es el promedio seiguira siendo 1
    })(AudioLevel || (AudioLevel = {}));
    var currentAudio = AudioLevel.medium;
    console.log(currentAudio);
    console.log(AudioLevel); // objeto
})();
