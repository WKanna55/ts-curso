# Introducción a la sección
En esta sección comenzaremos nuestros primeros pasos para comprender TypeScript y su sintaxis, pero nuevamente es básicamente JavaScript con tipado de variables, funciones, clases y nuevos tipos que no existen en JavaScript.



Antes de comenzar, personalmente me gusta mucho trabajar con TypeScript, ayuda mucho a cometer menos errors de programación por el costo de más código y tiempo de desarrollo, pero lo recuperamos a la hora de refactorizar o encontrar errores en nuestro programa a la hora de escribirlo.

En esta sección vamos a realizar ejercicios iniciales, exposiciones y generalidades que nos permitan seguir trabajando en el curso.

---

# Seccion 2: Notas rapidas 

----------

## 8. Hola mundo en Typescript

Para transpilar el codigo typescript a javascript se usa comando

> tsc app 

lo cual crea app.js

----------

## 9. TSConfig.json

para crear archivo de configuracion ejecutar el comando:

> tsc --init

al hacerlo se configura typescript para el proyecto permitiendonos ejecutar el comando

> tsc

que traspila todo el ts a js

----------

## 10. Watch mode

Hacer cambios en el codigo de typescript conlleva a transpilarlo nuevamente a cada momento.

Por ello existe un comando para compilar de forma automatica cuando haya cambios:

> tsc --watch
 
 o
 
> tsc -w 

