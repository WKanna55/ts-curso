(() => {
    // las tuplas son pares de valores, aunque tambien se puede hacer de 3 (trios), 4 (cuartetos), etc

    // asi se declaran las tuplas [string, number, etc]
    // no cconfundir con arrays quee seria su tipo asi (string | number | etc)[]

    const hero: [string, number] = ['Dr Strange', 100];

    // hero[0] = 50; // error en tuplas, en arrays si dejaria
    // hero[1] = 'Iron man'; // error =

    console.log(hero);

    // ... por esto tambien no deberia llamarse estrictamente tupla, ya que tambien se puede hacer trios, cuartetos, etc

    const hero2: [string, number, boolean] = ['Iron man', 50, false];
    


})()