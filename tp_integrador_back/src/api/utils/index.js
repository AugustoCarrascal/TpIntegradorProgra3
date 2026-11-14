/* logica para trabajar con archivos y rutas de proyectos (querremos apuntar a una ruta que sirva un css, una imagen)
usando la sintazis esmp (type: module) no podemos usar nativamente __dirname ni __filename, que necesitamos para : 
-trabajar con rutas absolutas
-resolver rutas de archivos estaticos
-construir paths para enviar html, css , imagenes, etc
-evitar rutas rotas en produccion

lo que haremos en este archivo es crear el bloque que reconstruya estas dos utilidades.
es decir, cuando trabajamos con express.js y las plantillas ejs necesitamos

-hacer referencia a arhchivos de plantillas .ejs
-servir arhcivos estaticos (css, js, imagenes, etc)
-construir rutas confiables independientes del sistema operativo
las rutas absolutas son esenciales para evitar errores cuando la aplicacion se mueve eentre directorios o servidores
*/

//importamos los modulos para trabajar con rutas
import { fileURLToPath } from "url"
import { dirname, join } from "path";

//Obtener el nombre del archivo actual
const __filename = fileURLToPath(import.meta.url);

/*
imort.meta.url: Proporciona la url absoluta del modulo actual -> fileURLToPath convierte esta URL a una ruta del sistema
(file:///ruta/al/archivo ---- >> /ruta/al/archivo)
*/

const __dirname = join(dirname(__filename), "../../../"); // salimos de la carpeta utils, api y src para apuntar la raiz de nuestro servidor
/*
imort.meta.url: Proporciona la url absoluta del modulo actual -> fileURLToPath convierte esta URL a una ruta del sistema
dirname(_filename): obtiene el directorio del archivo actual
join , "../../../") retrocede 3 niveles en la estructura de directorios para ir a la carpeta raiz de nuestro servidor 
/*
-fileUrlToPath:         convierte una url (file://) a una ruta del sistema de archivos
-dirname:               devuelve el directorio padre de una ruta
-join:                  une segmenetos de rutas de forma segura
*/

export {
    __dirname,
    join
}