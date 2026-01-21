(()=>{
    // usar tipo any lo menos posible o nunca usarlo, hasta el tsconfig no quiere que usemos por defecto

    let avenger: any = 123;
    // let avenger: string; // nos permite ver metodos y asignaciones erroneas
    // let avenger: number; 
    // const exists; // da error si no se inicializa una constante

    let exists; // por defecto es any
    let power; // por defecto es any 

    avenger = 'Dr. Strange';
    console.log(avenger.charAt(0)); // any no permite ver metodos para el autocompletado
    console.log((avenger as string).charAt(0)); // casteo no spemite autocompletado, es claro

    avenger = 'Dr. Strange';
    avenger = 150.2153;

    console.log(avenger.toFixed(2));
    console.log(<number>avenger.toFixed(2)); // otra forma de casteo, no tan claro a la primera

    console.log(exists); // undefined en consola
    console.log(power);
})()