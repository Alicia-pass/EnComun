# Hooks de React en la aplicación

Los hooks permiten gestionar el estado, ejecutar efectos secundarios y reutilizar la lógica entre los componentes funcionales.

En este caso, los vamos a utilizar para gestionar las propuestas, los votos, los formularios y los elementos de la interfaz.

## useState

Gestiona datos que pueden cambiar durante la interacción del usuario.

- Utilización: almacenar propuestas temporalmente, controlar los campos de los formularios y gestionar la apertura de las ventanas.
- Componentes: se utiliza en ListForm.tsx, ProposalForm.tsx, RandomPicker.tsx y userProposals.tsx

## useEffect

Ejecuta efectos secundarios cuando React actualiza la interfaz.

- Utilización: modifica el título de la ventana del navegador y controla la apertura de la ventana emergente.
- Dependencias: 
    - Sin array: se ejecuta después de cada renderizado.
    - Con array, []: se ejecuta al montar el componente, con una comprobación Strict Mode.
    - Con array con valor, [valor]: se ejecuta al montar el componente y cuando cambie el valor.
- Componentes: se utiliza en App.tsx y en Modal.tsx

## useMemo

Guarda el resultado de un cálculo entre renderizados y sus dependencias permanecen iguales.

- Utilización: ordenar las propuestas según su número de votos.
- Funcionamiento: crea una copia del array de propuestas, ordena de mayor a menor el número de votos y reutiliza el resultado mientras proposals no cambie.
- Ubicación: src/hooks/useProposals.ts

## useCallback

Mantiene estable la referencia de una función mientras sus dependencias no cambien.

- Utilización: define la función de votación.
- Funcionamiento: comprueba si el usuario ha votado, actualiza el contador de la propuesta, añade o elimina el identificador de la propuesta votada y actualiza la referencia de la función cuando cambia votedIds.
- Ubicación: src/hooks/useProposals.ts

## useRef

Mantiene una referencia a un elemento del DOM o a un valor entre renderizados.

- Utilización: en el componente Modal.ts para acceder al elemento dialog de HTML.
- Ubicación: src/hooks/useProposals.ts

## useProposals

Centraliza la gestión de propuestas y votos en un hook personalizado.

- Componentes: integra el componente ProposalCard.tsx
- Beneficios: reduce la cantidad de lógica en App.tsx, facilita la gestión de propuestas y permite reutilizar la lógica en los componentes.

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

