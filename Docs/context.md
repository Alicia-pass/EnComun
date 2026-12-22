# Context API

## Objetivo

Compartir la información del participante entre los diferentes componentes.

## Implementación

- AppContext.ts : define la información que se compartirá a los componentes.
- AppProvider.tsx : mantiene el nombre del participante con useState y lo comparte con los componentes.
- useAppContext.ts : proporciona el hook para acceder al contexto.

## Utilización 

La aplicación permite modificar el nombre del usuario y mostrarlo en Navbar.tsx 
Ambos componentes reciben los cambios en el mismo contexto.

## Limitaciones actuales

El nombre se almacena en la memoria y se reinicia al recargar la página.