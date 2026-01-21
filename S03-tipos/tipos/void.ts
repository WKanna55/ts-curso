(()=> {
    // void
    // funcion no retorna nada, ayuda a la leectura de funciones

    function callBatman() {

    }

    const a = callBatman(); // aca tiene void

    console.log(a); // js devuelve undefined, no hay valor de retorno
    // undefined != null

    // ---

    // function callSuperman(): void {
    //     return 2; // aca da error ya que al definir retorno void no deberia devolver nada
    // }

    // --- en funcion de flecha

    const callIronMan = ():void => {
        return;
    }
    

})()