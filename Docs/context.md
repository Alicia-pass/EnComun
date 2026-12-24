# Context API

## Objetivo

Compartir la información del participante entre los diferentes componentes.

## Estructura

```text
src/
├── context/
│   ├── AppContext.ts
│   └── AppProvider.tsx
└── hooks/
    └── useAppContext.ts
```

## AppContext

- Ubicación: src/context/AppContext.ts
- Funcionamiento: definir el tipo de información que se compartirá utilizando createContext.
- Elementos: participanteName contiene el nombre actual y setParticipanteName permite modificarlo.


## AppProvider

- Ubicación: src/context/AppProvider.ts
- Funcionamiento: el proveedor mantiene el nombre del participante mediante useState, AppContext.Provider comparte el nombre del participante y la función que permite actualizarlo. La propiedad value contiene los datos compartidos y children los componentes que pueden acceder.
- Integración en la aplicación: en main.ts ```text<AppProvider>``` envuelve la aplicación y los componentes situados dentro pueden acceder al contexto.

## useAppContext

- Ubicación: src/hooks/useAppContext.ts
- Funcionamiento: utiliza useContext que contiene los datos del contexto proporcionado por AppProvider.
- Uso en Navbar: Navbar obtiene el nombre con ```text const {participanteName} = useAppContext();``` y lo muestra en la barra de navegación con ```text <span>{participanteName}</span>```
- Edición del nombre: desde HomePage.tsx también se utiliza el mismo contexto para modificar el nombre y Navbar recibe el nuevo valor.

## Limitaciones actuales

- El nombre se almacena en la memoria y se reinicia al recargar la página.
- El contexto no implementa el registro de usuarios ni la sincronización entre navegadores.