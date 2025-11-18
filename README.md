# 📘 Medical System – Patient Management App

Sistema de gestión de pacientes desarrollado con **Node.js, Express, PostgreSQL, Sequelize, React y React Router**.
Diseñado para consultorios y clínicas que necesitan administrar pacientes, su información médica y estadísticas generales.

---

## 🚀 Características principales

### 🩺 Gestión completa de pacientes

- Crear pacientes
- Editar información
- Eliminar registros
- Validaciones avanzadas (DNI único, email único, formato de fecha, etc.)
- Historial clínico descriptivo

### 📊 Dashboard médico

- Total de pacientes
- Último paciente registrado
- Cantidad de pacientes con obra social

### 🔐 Sistema de autenticación

- Registro
- Login
- Tokens JWT
- Protección de rutas en frontend

### 📱 Interfaz moderna y responsive

- Sidebar con efecto **Glassmorphism + Blur**
- Menú hamburguesa en mobile
- Layout profesional tipo sistema hospitalario
- Encabezado “Medical System” minimalista

---

### 🖼 Capturas

📌 Reemplazá las rutas con tus imágenes

```bash

![Dashboard](./screenshots/dashboard.png)
![Nuevo Paciente](./screenshots/new-patient.png)
![Sidebar](./screenshots/sidebar.png)

```
---

## 🛠 Tecnologías utilizadas

### **Frontend**
- React 18
- React Router DOM
- Tailwind CSS
- Axios
- Lucide Icons

### **Backend**
- Node.js
- Express
- PostgreSQL
- Sequelize ORM
- JWT
- Bcrypt
- Dotenv

---

## 🗂️ Estructura del Proyecto

```bash
Patients-App/
│
├── backend/
│   ├── node_modules/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js               # Conexión a PostgreSQL mediante Sequelize
│   │   ├── controllers/
│   │   │   ├── authController.js   # Registro, login, obtener usuario autenticado
│   │   │   └── patientController.js # CRUD de pacientes
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js    # Valida JWT
│   │   │   ├── errorMiddleware.js   # Manejo global de errores (AppError)
│   │   │   └── notFound.js          # Middleware 404
│   │   ├── models/
│   │   │   ├── Patient.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── patientRoutes.js
│   │   ├── app.js                   # Configuración principal de Express
│   │   └── server.js                # Servidor + inicialización DB
│   ├── .env
│   ├── package.json
│   └── package-lock.json
│
└── frontend/
    ├── node_modules/
    ├── public/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── context/
    │   ├── hooks/
    │   ├── layouts/
    │   ├── pages/
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env
    ├── package.json
    └── package-lock.json

```

## ⚙️ Instalación y configuración

### 🔧 Clonar el repositorio
```bash
git clone git@github.com:benjabasso/app-pacientes.git
cd patients-app
```

### 🗄 Backend

#### 1️⃣ Instalar dependencias
```bash
cd backend
npm install
```
#### 2️⃣ Crear archivo .env
```bash
PORT=5173
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=medical_system
JWT_SECRET=supersecreto
```
#### 3️⃣ Ejecutar el servidor
```bash
npm run dev
```

### 💻 Frontend

#### 1️⃣ Instalar dependencias
```bash
cd frontend
npm install
```
#### 1️⃣ Instalar dependencias
```bash
cd frontend
npm install
```
### 2️⃣ Ejecutar el frontend
```bash
npm run dev
```

### 🔌 Endpoints principales

#### Pacientes
```bash
GET    /api/patients
GET    /api/patients/:id
POST   /api/patients
PATCH    /api/patients/:id
DELETE /api/patients/:id
```
#### Autenticación
```bash
POST   /api/auth/register
POST   /api/auth/login
```

### 🔒 Middleware y validaciones

✔ ErrorHandler global
✔ Validaciones manuales + Sequelize
✔ DNI y Email únicos
✔ Sanitización básica
✔ Control de fechas

### 📐 Arquitectura

**Patrón MVC:**
- Models → Definen entidades
- Controllers → Procesan lógica
- Routes → Puntos de entrada
- Middleware → Validación, auth, errores
- Frontend separado, consumiendo API vía **Axios**

La separación permite:
- **Escalabilidad**
- **Mantenimiento** claro
- **Facilidad** para agregar nuevas funciones

---

## 🧠 Aprendizajes Clave

- Integración React + Node + PostgreSQL
- Manejo de ORM real con Sequelize
- Validaciones avanzadas cliente/servidor
- Diseño responsive profesional
- Arquitectura limpia
- Autenticación JWT

## 🚧 Mejoras futuras

- Panel de roles (admin/doctor/receptionist)
- Exportar pacientes a PDF
- Subir estudios médicos
- Notas internas del consultorio
- Sistema de turnos
- Búsqueda avanzada por filtros

---

## 🤝 Contribuciones

🤝 Contribuciones

Las contribuciones son bienvenidas.
Hacé un fork del proyecto, creá una rama con tu mejora y abrí un **Pull Request**.

## 👤 Autor

### **Benjamin Basso**
### 📍 Argentina
### 🔗 GitHub