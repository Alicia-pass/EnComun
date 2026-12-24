# Rutas y navegación

Está ubicado en src/pages/ListDetaiRoute.tsx

## Objetivo

Permitir que los usuarios naveguen por las diferentes páginas de la aplicación mediante React Router.

## Tecnologías

- React Router
- Typescript
- React

## Configuración

Se ha configurado BrowserRouter en main.tsx para habilitar la navegación.

## Estructura de las rutas

| Ruta | Página | Función |
| --- | --- | --- |
| / | HomePage | Muestra el inicio y las listas disponibles |
| /lists | HomePage | Muestra las listas |
| /lists/:id | ListDetailPage | Muestra la lista seleccionada |
| /lists/new |   | Prevista para abrir un formulario de cración en la barra de navegación |
| * | NotFoundPage | Muestra la pagína de error 404 |


## Routes y Route

- Routes: agrupa todas las rutas de la aplicación.
- Route: se utiliza para relacionar una dirección con el componente que quiere mostrarse.
- Ejemplo del código:
```text
<Routes>

  <Route path="/" element={ <HomePage lists={lists} onCreateList={handleCreateList}/>}/>

</Routes>
```

## Navegación con Navbar

Utilizamos NavLink para navegar entre las páginas.

- Ejemplo en el código: ```text <NavLink to="/" end>Inicio</NavLink>```
- Funcionamiento: NavLink permite identificar la página activa y aplicar los estilos a la página correspondiente.

## Navegación desde las tarjetas

HomePage utiliza Link para abrir el detalle de una lista.

- Ejemplo en el código: 
```text
<Link to={`/lists/${list.id}`}>
  <ListCard list={list} />
</Link>
```
- Funcionamiento: cada tarjeta utiliza el identificador de su lista para construir la dirección.

## Parámetros de la ruta

La ruta /lists/:id contiene un parámetro dinámico.

- En el código:
```text
const { id } = useParams();
const list = lists.find((item) => item.id === id);
```
- Funcionamiento: ListDetailRoute utiliza useParams para recuperar el identificador, luego busca la lista correspondiente y si existe se muestra ListDetailPage con las propuestas correspondientes.

## Página 404

- Ubicación: src/pages/NotFoundPage.tsx
- Funcionamiento: se muestra cuando la dirección no coincide con ninguna ruta o cuando no se encuentra la lista solicitada, también hay un botón para volver al inicio.
- Ruta general: ```<Route path="*" element={<NotFoundPage />}/>```

## Limitaciones actuales

- Las listas y propuestas se almacenan en la memoria y al recargar la página pueden desaparecer o aparecar la página 404.
