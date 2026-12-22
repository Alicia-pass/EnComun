# Arquitectura de EnComún

## Objetivo

EnComún es una aplicación que permite a grupos de amigos y familias crear listas compartidas y votar para decidir cuál es su plan favorito.

## Tecnologías

- React y TypeScript para la interfaz.
- Vite para el desarrollo del frontend.
- Tailwind CSS para los estilos.
- React Router para la navegación.
- Node.js y Express para la API.

## Modelo de datos

- Lista: contiene el identificador, el nombre, la categoría y la fecha de creación.
- Propuesta: contiene el identificador, el nombre, la descripción, el enlace y el estado.
- Voto: relación entre el usuario y la propuesta.
- Categorías: planes, películas, libros, series y otros.
- Estado de la propuesta: realizado, pendiente.

## Componentes principales

Para crar la interfaz utilizaremos elementos reutilizables de React:

- Navbar: barra de navegación entre páginas.
- ListCard: Muestra todos los datos de la lista.
- ProposalCard: Muestra todos los datos de la propuesta.
- ListForm: permite crear o editar una lista.
- ProposalForm: permite crear o editar una propuesta.
- VoteButton: permite votar una propuesta.
- CategorySelector: permite seleccionar una categoría.
- StatusBadge: muestra el estado de una propuesta.
- Modal: abre una ventana para confirmaciones.
- RandomPicker: escoge una propuesta al azar.

## Gestión del estado

- React gestionará los formularios y las interacciones locales con componentes como: useState, useEffect, useMemo y useCallback.

- Contex API comparte la información global del participante.

## Diseño de la API

| Método | Endpoint | Código HTTPS | Función |
| --- | --- | --- | --- |
| GET | /api/v1/lists | 200 | Obtener listas |
| POST | /api/v1/lists | 201 | Crear lista |
| GET | /api/v1/lists/:id | 200 | Consultar lista |
| PATCH | /api/v1/lists/:id | 200 | Lista actualizada |
| DELETE | /api/v1/lists/:id | 204 | Lista eliminada |
| GET | /api/v1/lists/:id/proposals | 200 | Obtener propuestas |
| POST | /api/v1/lists/:id/proposals | 201 | Crear propuesta |
| PATCH | /api/v1/proposals/:id | 200 | Editar propuesta |
| DELETE| /api/v1/proposals/:id | 204 | Propuesta eliminada |
| POST | /api/v1/proposals/:id/votes | 201 | Votar propuesta |
| DELETE | /api/v1/proposals/:id/votes | 204 | Voto eliminado |
| GET | /api/v1/shared/:token | 200 | Ver la lista compartida |


## Errores

| Código HTTPS | Significado | Causa |
| --- | --- | --- |
| 400 | Bad Request | Datos no válidos | 
| 404 | Not Found | Datos no encontrados |
| 409 | Conflict | Acción realizada | 
| 500 | Internal Server Error | Error interno del servidor |


## Persistencia de datos

Los datos locales como las preferecias del usuario y su identificación se almacenarán en LocalStorage.
En mejoras futuras se añadirá una base de datos para consultas compartidas.


## Diagrama de flujo

```text
┌─────────────────────────────┐
│           USUARIO           |
|      Crea una propuesta     │
└──────────────┬──────────────┘
               ↕
┌─────────────────────────────┐
│          FRONTEND           │
│ React + TypeScript          │
│ Tailwind CSS + React Router |
|Recoge los datos del usuario │
└──────────────┬──────────────┘
               ↕ Respuesta en JSON y React actualiza
┌─────────────────────────────┐
│         API REST            │
│ /api/v1/lists               │
│ /api/v1/proposals           |
| Recibe petición HTTP        │
└──────────────┬──────────────┘
               ↕
┌─────────────────────────────┐
│          BACKEND            │
│ Node.js + Express           │
│ Routes → Controllers        |
| Valida y procesa los datos  │
└──────────────┬──────────────┘
               ↕
┌─────────────────────────────┐
│      BASE DE DATOS          │
│   Guarda la información     │
└─────────────────────────────┘


