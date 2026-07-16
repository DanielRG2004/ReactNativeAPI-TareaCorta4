# React Native API Demo

Aplicación móvil desarrollada con **React Native y Expo** como parte de la **Tarea Corta 4 – Investigación React Native** del curso de Tecnologías de Información del CUC.

La aplicación consume información desde una API REST pública, procesa los datos obtenidos en formato JSON y los muestra mediante una lista utilizando componentes reutilizables.

---

# Tecnologías utilizadas

* React Native
* Expo
* JavaScript / TypeScript
* Axios
* API REST
* FlatList
* React Hooks (`useState`, `useEffect`)

---

# Descripción del proyecto

Esta aplicación permite consultar información de usuarios desde un servicio REST externo y mostrar los datos obtenidos en una interfaz móvil.

El objetivo principal es demostrar:

* Consumo de servicios web REST.
* Manejo de respuestas JSON.
* Uso de componentes reutilizables.
* Separación de estilos y lógica.
* Organización limpia de un proyecto React Native.

---

# Funcionalidades

La aplicación incluye:

✅ Consumo de datos desde una API REST pública.
✅ Renderizado dinámico de información.
✅ Lista de usuarios utilizando FlatList.
✅ Componentes reutilizables.
✅ Manejo de estados con React Hooks.
✅ Separación de servicios y estilos.
✅ Interfaz compatible con Android mediante Expo.

---

# API utilizada

La aplicación utiliza la siguiente API pública:

```
https://jsonplaceholder.typicode.com/users
```

Esta API proporciona datos simulados de usuarios en formato JSON.

Ejemplo de respuesta:

```json
{
  "id": 1,
  "name": "Leanne Graham",
  "email": "leanne@example.com",
  "phone": "123-456-789"
}
```

---

# Estructura del proyecto

```
ReactNativeAPI-TareaCorta3
│
├── app/
│   └── index.tsx
│
├── assets/
│
├── components/
│   ├── UserCard.tsx
│   ├── SearchBar.tsx
│   └── Loading.tsx
│
├── services/
│   └── api.ts
│
├── styles/
│   ├── UserCardStyles.ts
│   └── SearchBarStyles.ts
│
├── hooks/
│
├── package.json
├── app.json
├── tsconfig.json
└── README.md
```

---

# Instalación del proyecto

## 1. Clonar el repositorio

```bash
git clone https://github.com/DanielRG2004/ReactNativeAPI-TareaCorta4.git
```

---

## 2. Entrar al proyecto

```bash
cd ReactNativeAPI-TareaCorta4
```

---

## 3. Instalar dependencias

```bash
npm install
```

---

# Ejecución del proyecto

Para iniciar la aplicación:

```bash
npx expo start
```

Después:

1. Abrir la aplicación **Expo Go** en el dispositivo móvil android.
2. Escanear el código QR mostrado en la terminal o navegador.
3. Esperar la carga del proyecto.

---

# Dependencias principales

## Axios

Utilizada para realizar solicitudes HTTP hacia la API REST.

Instalación:

```bash
npm install axios
```

---

# Componentes principales

## UserCard

Componente reutilizable encargado de mostrar la información de cada usuario.

Datos mostrados:

* Nombre.
* Correo electrónico.
* Teléfono.

---

## SearchBar

Componente utilizado para realizar búsquedas dentro de la lista de usuarios.

---

## Loading

Componente encargado de mostrar un indicador mientras se cargan los datos desde la API.

---

# Consumo de API

La conexión con el servicio REST se encuentra separada en:

```
services/api.ts
```

Ejemplo:

```typescript
export const getUsers = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/users"
  );

  return response.data;
};
```

---

# Hooks utilizados

## useState

Permite manejar información dinámica dentro de los componentes.

Ejemplo:

```typescript
const [users, setUsers] = useState([]);
```

---

## useEffect

Permite ejecutar acciones cuando el componente se carga.

Ejemplo:

```typescript
useEffect(() => {
  loadUsers();
}, []);
```

---

# Requisitos del sistema

Para ejecutar el proyecto se necesita:

* Node.js instalado.
* npm instalado.
* Expo Go en un dispositivo móvil.
* Conexión a Internet.

---

# Comandos utilizados

Instalar dependencias:

```bash
npm install
```

Ejecutar aplicación:

```bash
npx expo start
```

Crear versión de desarrollo:

```bash
npx expo prebuild
```

---

# Autor

Proyecto realizado para la Tarea Corta 4 – Investigación React Native.

Curso: Programación V
Institución: CUC
Año: 2026
