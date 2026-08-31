# Age Calculator

Una simple página web para calcular la edad **en años** de un usuario basado en su fecha de nacimiento.

## Preguntas de análisis

### ¿Cuál es la diferencia entre margin y padding?

La propiedad `margin` corresponde al espacio exterior al elemento, entre este y otros elementos.

El `padding` es el espacio interior al elemento, entre su contenido y su borde delimitado por su ancho y alto.

### ¿Por qué conviene usar una fuente alternativa como sans-serif?

Funciona como un _Fallback_. Si la fuente principal `Montserrat` no logra cargar, el navegador utiliza sans-serif.

### ¿Por qué `age` debe declararse con let y no con `const`?

Si utilizamos `const` para declarar `age`, no podremos modificar su valor. Al utilizar `let`, podemos modificar su contenido posteriormente de comprobar el mes y día.

### ¿Qué representan los dos lados del operador `||` en `birthdayHasNotOccurred`?

Representan un operador lógico `OR`. Si al menos una de las dos condiciones se cumple, la expresión es verdadera.

### ¿Por qué JavaScript usa month -1 al construir la fecha?

En `JavaScript`, los meses del objeto `Date` se representan con índices de 0 (Enero) a 11 (Diciembre).

### ¿Qué función cumple return dentro de las validaciones?

`return` detiene la ejecución de la función si faltan datos o son incorrectos. Puede devolver un valor.

### ¿Por qué restar solamente los años produce errores en algunos casos?

Si no comprobamos el mes y los días, asumimos que el cumpleaños del usuario ya ha pasado, lo que puede no ser correcto en algunas casos.

## Cierre y reflexión

### ¿Qué fue lo más difícil?

Comprender la lógica para determinar mediante los meses y días si el cumpleaños ha ocurrido o no.

### ¿Qué error encontró y cómo lo resolvió?

Si introducíamos una fecha próxima, el resultado podría estar en números negativos.

La solución fue comprobar `age` con un condicional ternario, crear textos personalizados para ambos casos y utilizarlos según corresponda.

### ¿Qué parte del proyecto podría reutilizar en otra aplicación?

Se podría reutilizar el sistema de una etiqueta HTML con `aria-live="polite"` y reemplazar su contenido con `JS`.

### Resultado y mejoras aplicadas

<img src="./preview/image.png" alt="JavaScript code with a web browser open showing the result" />

- La etiqueta `script` fue movida del `<body>` hacia `<meta>` con el atributo `defer`. Esto permite que el navegador descargue el JavaScript mientras continúa procesando el HTML. Esto es más eficiente que anotar esta etiqueta al final.
- El selector `*` para `box-sizing: border-box` no contempla a los pseudo elementos como `::before` o `::after`. Anotar `*, *::before, *::after` si lo hace.
- Dentro del CSS se modificaron colores y estilos varios para dar un aspecto personalizado utilizando el esquema de colores `Solarized`.
- Se incluyó un condicional ternario para manejar los números negativos en el código de JavaScript.
- Se realizaron mejoras semánticas al HTML.
