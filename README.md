# Sea & Surf Center - Gran Canaria

Página web responsive de una escuela de surf de alto rendimiento en Gran Canaria. Muestra los servicios de la escuela, un catálogo de material, el calendario de entrenamientos y una ruta por los mejores spots de surf de la isla.

Incluye una sección de **gestión de productos (CRUD)** de la tienda: permite ver el listado de productos, añadir, modificar y eliminar productos. Los datos se guardan en formato JSON en el navegador (localStorage) y el formulario valida todos sus campos. En móvil, el menú se despliega con un botón de hamburguesa.

## Inspiración 

Este proyecto está inspirado en el siguiente diseño de Dribbble:

* [Surf School Landing Page Design](https://dribbble.com/shots/8273283-Surf-School-Landing-Page-Design)

## Comenzando 

Para ver el proyecto solo hay que abrir el archivo `index.html` en un navegador web.

### Estructura de archivos 

```text
nuestra-tienda-surfera/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    └── images/
        ├── product-01.jpg
        ├── ...
        └── product-10.jpg
```

## Construido con 

* **HTML5** - Etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
* **CSS3** - Diseño responsive con Flexbox y media queries para 3 tamaños de dispositivo (móvil, tablet y escritorio).
* **JavaScript** - Menú de hamburguesa, CRUD de productos con datos en formato JSON y validación del formulario.
* **Font Awesome** - Librería de iconos.

## Autor 

* **Josué Álamo Santana** - Desarrollo y diseño.

## Agradecimientos 

* Al profesor Tiburcio, por las indicaciones del proyecto.
* A la comunidad surfera de Las Palmas de Gran Canaria (La Cícer y El Confital).


---------------------
--------------------------------------------
--------------------------------
-------------------------
---------------
-------------------
--------------------
----------------
------------------------------
--------------------------------------
-----------------
---------------------
------------------
------------------------
-----------------
------------------
----------------------
--------------
--------------
-----------------------
-----------
-----------------
-----------------
-----------------------
------------------
------------
-------------------------------------
-------------------------------------------
--------------
---------------
------------
---------------------------
-----------------
--------------
------------------
-------------------------------------------
----------------------
---------------------------------
---------------
--------------------------------------
-----------------------------------
----------------
----------------------------------------
------------------------
------------------------------
------------------------
----------------
-------------------------
----------------
------------------------
-----------
-----------------------------------------
-------------------
---------------------
-----------------------------------------------------
--------------------
--------------
------------------
----------------------------------------------------
---------------
-----------------
---------------------
-----------------------------
-------------------
----------------
---------------------
-----------------------------------------
--------------------------------------------
-------------------------
-------------------------------------------




------------------------------------------------












------------------------------------------------------




----------------------------------------------------




//EXAMEN TIPO 1

// EJERCICIO 1 — Círculo que cambia de color con botones

Al pulsar cada botón, cambia el color del círculo y aparece un mensaje en consola.
### html
<!-- EXAMEN TIPO 1 - EJERCICIO 1 -->
<section id="tipo1-ej1">
    <h2>Ejercicio 1</h2>
    <div id="circulo1"></div>
    <p>Haz clic para cambiar el color del círculo:</p>
    <button id="boton-verde">Verde</button>
</section>

### CSS
/* EXAMEN TIPO 1 - EJERCICIO 1 */
#tipo1-ej1 { text-align: center; padding: 30px; }
#circulo1 {
    width: 100px;
    height: 100px;
    background-color: white;
    border: 1px solid gray;
    border-radius: 50%;
    margin: 20px auto;
}
#tipo1-ej1 button { padding: 5px 12px; margin: 5px; cursor: pointer; }
### JAVASCRIPT
/* EXAMEN TIPO 1 - EJERCICIO 1 */
// Buscamos el círculo y los botones
let circulo1 = document.getElementById("circulo1");
let botonVerde = document.getElementById("boton-verde");
let botonRojo = document.getElementById("boton-rojo");
let botonAzul = document.getElementById("boton-azul");

// Botón verde
botonVerde.addEventListener("click", function() {
    circulo1.style.backgroundColor = "green";
    console.log("Se ha pulsado el botón verde");
});

// Botón rojo
botonRojo.addEventListener("click", function() {
    circulo1.style.backgroundColor = "red";
    console.log("Se ha pulsado el botón rojo");
});

// Botón azul
botonAzul.addEventListener("click", function() {
    circulo1.style.backgroundColor = "blue";
    console.log("Se ha pulsado el botón azul");
});
```

## EJERCICIO 2 — Frases célebres y likes (+ / -)

Las frases se guardan en un array de objetos con `phrase` y `likes`. Los botones aumentan o disminuyen los likes y **nunca permiten likes negativos**.

### INDEX (solo la sección HTML)

```html
<!-- EXAMEN TIPO 1 - EJERCICIO 2 -->
<section id="tipo1-ej2">
    <h2>Ejercicio 2</h2>
    <div id="lista-frases"></div>
</section>
```

### CSS
/* EXAMEN TIPO 1 - EJERCICIO 2 */
#tipo1-ej2 { text-align: center; padding: 30px; }
.frase {
    background-color: aqua;
    padding: 15px;
    margin: 10px auto;
    border-radius: 10px;
    max-width: 450px;
}
.frase button { margin: 5px; padding: 5px 12px; cursor: pointer; }
```

### JAVASCRIPT

```javascript
/* EXAMEN TIPO 1 - EJERCICIO 2 */
// Array de objetos JSON (frases y likes)
let frases = [
    { phrase: "La vida es bella", likes: 3 },
    { phrase: "Nunca dejes de aprender", likes: 5 },
    { phrase: "El tiempo es oro", likes: 0 }
];

let listaFrases = document.getElementById("lista-frases");

// Mostrar todas las frases
function mostrarFrases() {
    listaFrases.innerHTML = "";

    for (let i = 0; i < frases.length; i++) {
        listaFrases.innerHTML += `
            <div class="frase">
                <p>${frases[i].phrase}</p>
                <p>Likes: ${frases[i].likes}</p>
                <button onclick="sumarLike(${i})">+</button>
                <button onclick="restarLike(${i})">-</button>
            </div>
        `;
    }
}

// Sumar un like
function sumarLike(i) {
    console.log("Se ha pulsado + en la frase de índice " + i);
    frases[i].likes = frases[i].likes + 1;
    mostrarFrases();
}

// Restar un like solo si es mayor que 0
function restarLike(i) {
    console.log("Se ha pulsado - en la frase de índice " + i);
    if (frases[i].likes > 0) {
        frases[i].likes = frases[i].likes - 1;
    }
    mostrarFrases();
}

// Mostrar al cargar
mostrarFrases();
```

---

# EXAMEN TIPO 2

## EJERCICIO 1 — Caja y sección que alternan blanco y verde
html
<section id="tipo2-ej1">
    <h2>Ejercicio 1</h2>
    <div id="caja2"></div>
    <p>Haz clic para cambiar el color de la caja y de la sección:</p>
    <button id="cambiar2">Cambiar</button>
</section>


### CSS
#tipo2-ej1 {
    background-color: green;
    text-align: center;
    padding: 30px;
}
#caja2 {
    background-color: white;
    width: 60px;
    height: 100px;
    border-radius: 10px;
    margin: 20px auto;
}
#cambiar2 { padding: 5px 12px; cursor: pointer; }

### JAVASCRIPT
let seccion2 = document.getElementById("tipo2-ej1");
let caja2 = document.getElementById("caja2");
let boton2 = document.getElementById("cambiar2");

// Al pulsar el botón, cambiar ambos colores
boton2.addEventListener("click", function() {
    if (caja2.style.backgroundColor == "green") {
        caja2.style.backgroundColor = "white";
        seccion2.style.backgroundColor = "green";
        console.log("Caja blanca y sección verde");
    } else {
        caja2.style.backgroundColor = "green";
        seccion2.style.backgroundColor = "white";
        console.log("Caja verde y sección blanca");
    }
});
```

## EJERCICIO 2 — Añadir equipos de fútbol y puntos
### html
<!-- EXAMEN TIPO 2 - EJERCICIO 2 -->
<section id="tipo2-ej2">
    <h2>Ejercicio 2</h2>
    <label for="equipo2">Equipo:</label>
    <input type="text" id="equipo2" placeholder="Equipo">
    <label for="puntos2">Puntos:</label>
    <input type="number" id="puntos2" placeholder="Puntos">
    <button id="anadir2">Añadir Equipo</button>
    <div id="lista-equipos"></div>
</section>
```

### CSS
#tipo2-ej2 { text-align: center; padding: 30px; }
#tipo2-ej2 input, #tipo2-ej2 button { padding: 6px; margin: 5px; }
.equipo {
    background-color: aqua;
    padding: 15px;
    margin: 10px auto;
    border-radius: 10px;
    max-width: 450px;
}
### JAVASCRIPT
// Array de equipos
let equipos = [
    { team: "UD Las Palmas", points: 30 },
    { team: "Real Madrid", points: 25 },
    { team: "Barcelona", points: 20 },
    { team: "Tenerife", points: 5 }
];

let listaEquipos = document.getElementById("lista-equipos");
let campoEquipo = document.getElementById("equipo2");
let campoPuntos = document.getElementById("puntos2");
let botonAnadir = document.getElementById("anadir2");

// Mostrar la lista de equipos
function mostrarEquipos() {
    listaEquipos.innerHTML = "";
    for (let i = 0; i < equipos.length; i++) {
        listaEquipos.innerHTML += `
            <div class="equipo">
                <p>${equipos[i].team}</p>
                <p>(${equipos[i].points} puntos)</p>
            </div>
        `;
    }
}

// Añadir equipo al pulsar el botón
botonAnadir.addEventListener("click", function() {
    let nombre = campoEquipo.value;
    let puntos = campoPuntos.value;

    // Comprobar si falta algún dato
    if (nombre.trim() == "" || puntos == "") {
        console.log("Faltan datos");
    } else {
        // Crear objeto nuevo y guardarlo en el array
        let nuevoEquipo = { team: nombre, points: Number(puntos) };
        equipos.push(nuevoEquipo);
        console.log("Se ha añadido el equipo " + nombre);

        // Limpiar los campos y actualizar el listado
        campoEquipo.value = "";
        campoPuntos.value = "";
        mostrarEquipos();
    }
});

mostrarEquipos();
```

---

# EXAMEN TIPO 3

## EJERCICIO  — cajas que cambian de color al hacer clic

###  HTML
<!-- EXAMEN TIPO 3 - EJERCICIO 1 -->
<section id="tipo3-ej1">
    <h2>Ejercicio 1</h2>
    <div id="boxes">
        <div class="box" id="red-box"><span>Rojo</span></div>
    </div>
    <p>Haz clic sobre las cajas para cambiar su color</p>
</section>
```

### CSS

```css
/* EXAMEN TIPO 3 - EJERCICIO 1 */
#tipo3-ej1 { text-align: center; padding: 30px; }
#boxes { display: flex; flex-direction: row; justify-content: center; gap: 20px; margin: 20px; }
.box {
    text-align: center;
    width: 100px;
    height: 100px;
    background-color: gray;
    color: white;
    border-radius: 10px;
    padding-top: 40px;
    cursor: pointer;
}


### JAVASCRIPT (manage-colors.js)

```javascript
/* EXAMEN TIPO 3 - EJERCICIO 1 */
let rojo = document.getElementById("red-box");

// CAJA ROJA
rojo.addEventListener("click", function() {
    if (rojo.style.backgroundColor == "red") {
        rojo.style.backgroundColor = "gray";
        console.log("Caja roja vuelve a gris");
    } else {
        rojo.style.backgroundColor = "red";
        console.log("Caja cambia a rojo");
    }
});

```

## EJERCICIO  Mostrar, consultar y eliminar películas

### HTML
<!-- EXAMEN TIPO 3 - EJERCICIO 2 -->
<section id="tipo3-ej2">
    <h2>Ejercicio 2</h2>
    <p>Últimas películas del listado</p>
    <div id="movie-container">
        <div id="movie"></div>
    </div>
</section>
```

### CSS
#tipo3-ej2 { text-align: center; padding: 30px; }
#movie-container { max-width: 620px; margin: 20px auto; }
#movie { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; }
.pelicula {
    background-color: aqua;
    width: 280px;
    margin: 5px;
    padding: 15px;
    border-radius: 10px;
}
.pelicula button { padding: 5px; margin: 5px; cursor: pointer; }
```

### JAVASCRIPT (manage-movies.js)

```javascript
// Películas guardadas en un array de objetos JSON
let peliculas = [
    { title: "Jurassic Park", year: 1993 },
];

let movie = document.getElementById("movie");

// Mostrar las películas en pantalla
function mostrarPeliculas() {
    movie.innerHTML = "";

    for (let i = 0; i < peliculas.length; i++) {
        movie.innerHTML += `
            <div class="pelicula">
                <h3>${peliculas[i].title}</h3>
                <p>(${peliculas[i].year})</p>
                <button onclick="eliminarPelicula(${i})">Eliminar</button>
                <button onclick="mostrarInfo(${i})">Mostrar Info en consola</button>
            </div>
        `;
    }
}

// Mostrar información de una película en la consola
function mostrarInfo(i) {
    console.log("Película: " + peliculas[i].title);
    console.log("Año: " + peliculas[i].year);
}

// Borrar una película por su posición en el array
function eliminarPelicula(i) {
    console.log("Se ha borrado la película del índice " + i);
    peliculas.splice(i, 1);
    console.log(peliculas);
    mostrarPeliculas();
}

mostrarPeliculas();
```

---












