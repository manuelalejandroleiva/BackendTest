# 🚀 API de Tareas (Node.js, Express, Prisma & Docker)

API REST desarrollada con Node.js, Express, Prisma ORM y SQLite, completamente contenerizada mediante Docker y Docker Compose para garantizar un entorno de desarrollo reproducible y sin fricciones.

---

## 🛠️ 1. Cómo ejecutar el proyecto

La forma más rápida y recomendada de levantar todo el entorno es utilizando **Docker Compose**.

### Prerrequisitos
* Tener instalado [Docker Desktop](https://www.docker.com/products/docker-desktop/) en tu sistema (macOS, Windows o Linux).

### Ejecución con un solo comando
1. Abre tu terminal en la carpeta raíz del proyecto.
2. Ejecuta el siguiente comando para construir la imagen y levantar el contenedor en segundo plano:
   ```bash
   docker compose up -d --build

### O en tu local tener instalado node
1. En tu terminal accede a la raiz del proyecto 
2. ejecuta yarn install 
3. ejecuta el comando yarn dev y se ejecutara en desarrollo



### Cómo se usó la Inteligencia Artificial (IA)
Durante el desarrollo de este proyecto, la IA actuó como un par programador y asistente de resolución de errores:

Qué se le pidió:

Configurar la estructura inicial del docker-compose.yml y optimizar el Dockerfile para Node.js y Prisma.

Solucionar errores críticos de compilación nativa (node-gyp fallando al compilar better-sqlite3 por falta de Python y compiladores en Alpine).

Resolver la inyección de la variable de entorno DATABASE_URL para Prisma dentro del contenedor.

Diseñar la estructura para conectar la API de manera fluida con una aplicación de React utilizando CORS.

Qué se aceptó:

La incorporación de las dependencias python3, make y g++ dentro del comando apk add en el Dockerfile.

La reestructuración del archivo docker-compose.yml eliminando la propiedad obsoleta version y asegurando una correcta sintaxis YAML en listas y volúmenes.

La implementación del middleware cors en Express.

Qué se ajustó / corrigió:

Se corrigieron pequeños detalles de formato en los scripts del package.json (eliminando nombres duplicados o sintaxis incorrecta en scripts de desarrollo).

Se validó manualmente la ruta de los volúmenes para asegurar que la persistencia de la base de datos SQLite reflejara los cambios tanto en la máquina anfitriona como en el contenedor.