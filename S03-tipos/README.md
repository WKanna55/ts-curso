# ¿Qué veremos en esta sección?
En esta sección aprenderemos:

¿Qué son los tipos de datos?
Una introducción a los diferentes tipos de datos que existen en TypeScript.

- Booleanos.
- Números.
- Strings.
- Tipo Any.
- Arreglos.
- Tuplas.
- Enumeraciones
- Retorno void
- Null
- Undefined

Y al final un exámen práctico y seguidamente un examen teórico.

---

# Seccion 3: Notas rapidas 

----------

## 14. inferir tipos y modo estricto

funcion anonima autoinvocada nos ayuda a que el codigo ded un archivo noo entre en el scope global de ts/js, haciendo posible trabajar con muchos archivos, por ejemplo variable "a" en archivo1.ts y variable "a" en archivo2.ts daria error, coon la funcion autoinvocada no.

Forma:

> (() => {})()

y se transpila a js asi si es EM5

> (function (){})();

----------
