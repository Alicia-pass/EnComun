# Formularios de EnComún

Los formularios de la aplicación permiten crear listas y añadir propuestas mediante campos controlados de React.

Utilizamos useState para la gestión de los valores introducidos y los mensajes de error.

## ListForm

Formulario para crear una lista.

- Ubicación: src/components/ListForm.tsx
- Funcionamiento: permite crear una lista con dos campos obligatorios. El nombre de tipo texto y las categorías (planes, libros, películas, series y otros) que se seleccionan con botones.
- Gestión del estado: name guarda el nombre, category la categoría seleccionada y error el mensaje de error.
- Validación: el nombre debe contener al menos un carácter después de los espacios iniciales y finales, despúes se ejecuta onSubmit y se reinician los campos.
- Integración: ListForm utiliza CategorySelector para la selección de categorías y en HomePage está dentro de ```<Modal>``` para recibir los datos y crar la lista.

## ProposalForm

Formulario para crear una proposición.

- Ubicación: src/components/ProposalForm.tsx
- Funcionamiento: permite añadir una proposición a una lista exixtente, cuando los datos son válidos se ejecuta onSubmit.
- Campos:

    | Campo | Tipo | Obligatorio |
    | --- | --- | --- |
    | Título | Texto | Si |
    | Descripción | Texto | No |
    | Enlace | URL | No |
    | Estado | Selector | Si |

- Gestión del estado: useState permite actualizar los datos del formulario mientars el usuario escribe. Cada variable tiene su propia función que actualiza su valor: 

    | Variable | Función | Valor inicial |
    | --- | --- | --- |
    | ```title``` | Guarda el título | ```""``` |
    | ```description``` | Guarda la descripción | ```""``` |
    | ```url``` | Guarda el enlace | ```""``` |
    | ```status``` | Guarda el estado de la propuesta | ```"pending"``` |
    | ```error``` | Guarda el mensaje de error | ```""``` |

- Estados de la propuesta disponibles: ```"pending"``` que muestra Pendiente y ```"completed"``` que muestra Completado.
- Validación: el título es obligatorio y el campo del enlace utiliza ```type= "url"``` para comprobar el formato del enlace.
- Integración: ListDetailRoute muestra el formulario dentro de un modal y asocia la propuesta con la lista abierta.

## Notification

Informa al usuario de que la lista o la propuesta se ha creado.

- Ubicación: src/components/Notification.tsx
- Funcionamiento: en App.tsx se utiliza useState para almacenar la notificación activa, después de crear la lista se muestra el mensaje y después de añadir la propuesta también.
- Cierre automático: se utiliza useEffect para cerrar la notificación después de tres segundos y la función de limpieza cancela el temporizador.
- Validación: los formularios ya comprueban los campos, si los datos son incorrectos se muestra el mensaje de error y si son válidos el de confirmación


## Formularios controlados

Los formularios utilizan el estado de React como valor de sus campos, con cada cambio del usuario se actualizan mediante onChange.

Este formato permite validar los datos, mostrar errores y limpiar los campos después del envío.

Para prevenir el envío ambos formularios utilizan ```event.preventDefault();``` para que el navegador no recargue la página al enviar el formulario.

## Mensaje de error

Los mensajes de error solo se muestran cuando falta un campo obligatorio.

La utilización de ```role = "alert"``` permite que se anucie el mensaje.