# Componentes de la aplicación

## Introducción

Utilizamos componentes de React para construir la interfaz, cada uno tiene su propia función pero también pueden combinarse.

Todos los componentes se encuentran en src/components y utilizan Typescripy para definir los datos y Tailwind CSS para aplicar los estilos.

## Tipos de datos

Los componentes usan los tipos de datos definidos en src/types/index.ts y son los siguientes:

- List: reperesenta una lista.
- Proposal: representa una propuesta de la lista.
- Category: define las categorías, que son movies, plans, series y books.
- ProposalStatus: define el estado de la propuesta, los estados son pending y completed.

## Navbar

Barra de navegación entre las páginas de la aplicación.

- Ubicación: src/components/Navbar.tsx
- Funcionamiento: utiliza NavLink de ReactRouter para crear enlaces internos, también la propiedad isActive que permite identificar la página y aplicar un estilo diferente al enlace.
- Props: no necesita props ya que las sutas están definidas en el componente.

## ListCard

Mostrar la lista.

- Ubicación: src/components/ListCard.tsx
- Funcionamiento: recibe un objeto list y muestra su título y categoría.
- Props: utiliza el prop list de tipo List para mostrar una lista.

## ProposalCard

Muestra todas las propuestas y permite que el usuario vote una.

- Ubicación: src/components/ProposalCard.tsx
- Funcionamiento: recibe una propuesta y representa su título, descripción, estado, votos y enlace. Usa StatusBadge para representar el estado y VoteButton para manejar la votación que la comunica mediante onVote.
- Props: utiliza el prop proposal de tipo Proposal para los datos de una propuesta, utiliza el prop hasVoted de tipo boolean para indicar si el usuario ha votado y utiliza el prop onVote de tipo (id: string) => void para identificar el voto de la propuesta.

## VoteButton

Botón para votar una propuesta.

- Ubicación: src/components/VoteButton.tsx
- Funcionamiento: muestra el número de votos y cambia su estilo según el valor de hasVoted. Al pulsarlo se ejecuta onVoted, que comunica su estado.
- Props: utiliza el prop votes de tipo number para guardar el número de votos, utiliza el prop hasVoted de tipo boolean para indicar si el usuario ha votado y utiliza el prop on vote de tipo () => void para saber si se pulsa el botón.

## StatusBadge

Identificar el estado de una propuesta.

- Ubicación: src/components/StatusBadge.tsx
- Funcionamiento: recibe un valor de tipo ProposalStatus y muestra la estqueta correspondiente, las pendientes es de color amarillo y las completadas de color verde.
- Prop: utiliza el prop status de tipo ProposalStatus para ver el estado actual de la propuesta.

## CategorySelector

Lista desplegable para seleccionar una categoría.

- Ubicación: src/components/CategorySelector.tsx
- Funcionamiento: muestra las categorías y ejecuta onChange si el usuario cambia la categoría.
- Props: utiliza el prop value de tipo Category para saber la categoría seleccionada y utiliza el prop onChange de tipo (category: Category) => void para actualizar una categoría.
- Se utiliza dentro de ListForm.tsx para seleccionar la categoría al crear una lista.

## ListForm

Formulario para crear una lista.

- Ubicación: src/components/ListForm.tsx
- Funcionamiento: contiene un campo para el nombre y otro para la categoría, utiliza useState para la gestión de los valores y mensajes de error y cuando los datos son válidos se guardan ejecutando onSubmit.
- Props: utiliza el prop onSubmit de tipo (data: { name: string; category: Category }) => void para recibir los datos de la lista.
- Utiliza CategorySelector.tsx y puede colocarse dentro de Modal.tsx

## ProposalForm

Formulario para crear una propuesta en una lista.

- Ubicación: src/components/ProposalForm.tsx
- Funcionamiento: crea un formulario que recoge el título, la descripción, el enlace y el estado; cada campo controlado con useState y después de validar los datos se ejecuta onSubmit para guardar toda la información.
- Props: se utiliza el prop onSubmit de tipo (data: ProposalFormData) => void para recibir los datos de la propuesta.

## Modal

Mostrar formularios en una ventana emergente sin abandonar la página principal.

- Ubicación: src/components/Modal.tsx
- Funcionamiento: utiliza el elemento dialog de HTML, una referencia creada con userRef y un efecto con userEffect; isOpen controla la apertura de la ventana y children recibe el contenido del formulario.
- Props: utiliza el prop title de tipo string para el título de la ventana, utiliza el prop isOpen de tipo boolean para controlar si la ventana está abierta, utiliza el prop onClose de tipo () => void para cerrar la ventana y utiliza el prop children de tipo ReactNode para el contenido que se muestra en el formulario.

## RandomPicker

Selecciona una propuesta al azar.

- Ubicación: src/components/RandomPicker.tsx
- Funcionamiento: recibe las propuestas, filtra las que tienen estado pending, se genera un índice aleatorio con Math.random() y Math.floor(), el identificador se guarda con useState y se muestra el título.
- Props: se utiliza el prop proposals de tipo Proposals[] para recoger todas las propuestas posibles para seleccionar.

## Notification

Muestra una notificación visual cuando el usuario completa correctamente una acción.

- Ubicación: src/components/Notification.tsx
- Funcionamiento: el componente se muestra cuando existe una notificación activa, useEffect controla el cierre automático despúes de tres segundos, también el usuario lo puede cerrar con un botón.
- Props: se utiliza el prop message de tipo string para el texto que se muestra en la notificación y se utiliza el prop onClose de tipo () => void para poder cerrar la notificación.
  

## Componentes reutilizables

Todos los componentes que hemos creado están pensados para ser reutilizables, ya que reciben los datos mediante props y comunican sus acciones con funciones.

- ProposalCard.tsx reutiliza VoteButton.tsx y StatusBadge.tsx
- ListForm reutiliza CategorySelector.tsx
 


