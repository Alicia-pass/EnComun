# Hooks de React en la aplicación

Los hooks permiten gestionar el estado, ejecutar efectos secundarios y reutilizar la lógica entre los componentes funcionales.

En este caso, los vamos a utilizar para gestionar las propuestas, los votos, los formularios y los elementos de la interfaz.

## useState

Gestiona datos que pueden cambiar durante la interacción del usuario.

- Cómo se usa: almacena propuestas temporalmente, controla los campos de los formularios y gestiona la apertura de las ventanas.
- Dónde se usa: se utiliza en App.tsx, ListForm.tsx, ProposalForm.tsx, RandomPicker.tsx y AppProvider.tsx

## useEffect

Ejecuta efectos secundarios cuando React actualiza la interfaz.

- Cómo se usa: modifica el título de la ventana del navegador y controla la apertura de la ventana emergente.
- Dependencias: 
    - Sin array: se ejecuta después de cada renderizado.
    - Con array, [ ]: se ejecuta al montar el componente, con una comprobación Strict Mode.
    - Con array con valor, [valor]: se ejecuta al montar el componente y cuando cambie el valor.
- Dónde se usa: se utiliza en App.tsx y en Modal.tsx
- Uso en el componente Notification.tsx : inicia un temporizador de tres segundos para cerrar atumáticamente la ventana de notificación y utiliza clearTimeout para cancelar el temporizador anterior.

## useMemo

Guarda el resultado de un cálculo entre renderizados y sus dependencias permanecen iguales.

- Cómo se usa: ordenar las propuestas según su número de votos.
- Funcionamiento: crea una copia del array de propuestas, ordena de mayor a menor el número de votos y reutiliza el resultado mientras proposals no cambie.
- Dónde se usa: se utiliza en useProposals.ts y ListDetaliPage.tsx

## useCallback

Mantiene estable la referencia de una función mientras sus dependencias no cambien.

- cómo se usa: define la función de votación, llamada handleVote.
- Funcionamiento: comprueba si el usuario ha votado, actualiza el contador de la propuesta, añade o elimina el identificador de la propuesta votada y actualiza la referencia de la función cuando cambia votedIds.
- Dónde se usa: se utiliza en useProposals.ts 

## useRef

Mantiene una referencia a un elemento del DOM o a un valor entre renderizados.

- Cómo se usa: en el componente Modal.ts para acceder al elemento dialog de HTML.
- Dónde se usa: se utiliza en useProposals.ts

## useProposals

Centraliza la gestión de propuestas y votos en un hook personalizado.

- Componentes: integra el componente ProposalCard.tsx
- Beneficios: reduce la cantidad de lógica en App.tsx, facilita la gestión de propuestas y permite reutilizar la lógica en los componentes.
- Ubicación: src/hooks/useProposals.ts

### Datos que recibe

| Párametro | Tipo | Descripción |
| --- | --- | --- |
| initialProposals | Proposal[] | Propuestas iniciales |


### Datos que devuelve

| Elemento | Descripción |
| --- | --- |
| proposals | Propuestas actuales |
| setProposals | Función que actualiza las propuestas |
| sortedProposals | Ordena las propuestas por votos |
| votedIds | Identificador de propuestas votadas |
| handleVote | Función para votar o retirar el voto |


## useAppContext

Facilita el acceso al contexto global de la aplicación.

- El hook también utiliza useContext para obtener los datos.
- Ubicación: src/hooks/useAppContext.ts

