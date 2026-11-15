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