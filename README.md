# APLICACIONES DISTRIBUIDAS 

Esta práctica fue desarrollada en clases de la asignatura **Aplicaciones Distribuidas**.  
En esta práctica se implementó una **API RESTful** utilizando **Node.js**, **Express.js** y **MongoDB** con **Mongoose**. La API permite gestionar información de **autores, géneros y libros** a través de endpoints CRUD, asegurando la integridad de los datos y la relación entre colecciones.

---

## Tecnologías utilizadas
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman (para pruebas y validación de endpoints)
- Nodemon (para desarrollo)

---

## Estructura del proyecto
- **models/** → Contiene los esquemas de MongoDB (Autor, Género, Libro)  
- **routes/** → Contiene los endpoints de la API (Autor, Género, Libro)  
- **index.js** → Archivo principal para iniciar la aplicación  
- **connectDB.js** → Configuración de la conexión a MongoDB  

---

## Endpoints disponibles

### Autor
- `GET /autor` → Obtener todos los autores  
- `GET /autor/:id` → Obtener un autor específico  
- `POST /autor` → Crear un nuevo autor  
- `PUT /autor/:id` → Actualizar un autor existente  
- `DELETE /autor/:id` → Eliminar un autor  

### Género
- `GET /genero` → Obtener todos los géneros  
- `GET /genero/:id` → Obtener un género específico  
- `POST /genero` → Crear un nuevo género  
- `PUT /genero/:id` → Actualizar un género existente  
- `DELETE /genero/:id` → Eliminar un género  

### Libro
- `GET /libro` → Obtener todos los libros con información de autor y género  
- `GET /libro/:id` → Obtener un libro específico  
- `GET /libro/autor/:id_autor` → Obtener libros de un autor específico  
- `GET /libro/genero/:id_genero` → Obtener libros de un género específico  
- `POST /libro` → Crear un nuevo libro (verifica claves foráneas)  
- `PUT /libro/:id` → Actualizar un libro existente  
- `DELETE /libro/:id` → Eliminar un libro  

---

## Instrucciones para ejecutar el proyecto

### 1. Instalar dependencias
Ejecuta el siguiente comando en la raíz del proyecto:

    npm install

###  2. Iniciar la aplicación
Puedes iniciar el proyecto con cualquiera de los siguientes comandos:

    npm start 

O para desarrollo con reinicio automático:

    npm run dev

---

##  Validación de la API
La API fue probada utilizando Postman para todos los endpoints de autores, géneros y libros.
Se verificó que:

- Las operaciones CRUD funcionan correctamente.
- Los datos se almacenan, actualizan y eliminan en MongoDB.
- Las relaciones entre libros, autores y géneros se gestionan adecuadamente con populate.
- Los errores y mensajes de validación se manejan correctamente.



