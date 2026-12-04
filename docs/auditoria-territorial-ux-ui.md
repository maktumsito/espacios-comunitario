# Auditoría UX/UI y reorganización funcional de territorial.ai.studio

Versión de prueba declarada por el usuario. Fecha de referencia: **1 de octubre de 2026, America/Santiago**. Fuente principal: [sitio inspeccionado directamente](https://territorial.ai.studio/). Este documento amplía el informe inicial limitado al acceso.

**Método y límites.** Se ingresó, con autorización, en Coordinación, Asistente Social y Territorial. Se revisaron pantallas, formularios, controles condicionales, catálogos, estados vacíos, cargas, tres estados de expediente, modales y siete resoluciones. Se usaron el contenido renderizado, el árbol de accesibilidad, medidas del DOM y capturas. El código del repositorio no se utilizó para inferir lo desplegado. Las frecuencias de uso son estimaciones de diseño, no analítica real.

No se crearon ni guardaron casos; no se registraron gestiones, certificaciones, reasignaciones, resoluciones ni revisiones. Tampoco se cambiaron claves, permisos, categorías o macrozonas, se importaron registros, se normalizaron datos o se enviaron mensajes. Las acciones de escritura se inspeccionaron hasta donde permiten sus pantallas sin confirmar. No se forzaron errores del servidor.

## 1. Resumen ejecutivo

La aplicación es un sistema municipal de **registro, derivación, seguimiento profesional y supervisión de casos sociales/territoriales**. Tiene tres experiencias por rol, una bandeja común, expedientes, un mapa individual, una vista agregada de demanda, notificaciones y administración.

Su lenguaje visual ya se aproxima a Soft UI: superficies claras, azul institucional, tarjetas redondeadas y sombras suaves. La principal oportunidad está en la **organización de tareas y estados**, además de problemas concretos de responsive y accesibilidad.

Las dos prioridades de mayor impacto son:

- El mapa móvil se reduce a **30,4 px de ancho** con la lista lateral abierta, en un viewport de 390 px. Ocultar la lista lo amplía a 350,4 px. El problema está comprobado, no es una hipótesis estética.
- La navegación desborda horizontalmente y pierde accesos a **Demanda y Usuarios** en 390/430 px sin un menú alternativo observable.

El registro y la revisión por lotes se benefician de pasos breves con revisión final. La bandeja, el expediente y los mapas necesitan acceso directo y divulgación progresiva, no un wizard general.

Se documentan **238 entradas funcionales** y se conserva una correspondencia de 238 entradas en la matriz. Se cuentan definiciones de controles, información, resultados y estados; las instancias repetidas se agrupan explícitamente. Esto no equivale a 238 endpoints ni a 238 funciones de negocio independientes.

No se identificaron herramientas de IA, generación ni streaming en las superficies inspeccionadas. Los atajos son textos predefinidos y los estados de carga vistos corresponden a autenticación, servicios, mapas y bitácoras.

## 2. Mapa actual de territorial.ai.studio

La navegación inspeccionada cambia vistas dentro de la URL raíz. No se comprobó persistencia de rutas mediante URL o navegación Atrás del navegador.

```text
territorial.ai.studio/
├─ Acceso
│  ├─ Usuario de listado / usuario manual
│  └─ PIN → Verificando acceso → vista del rol
├─ Casos
│  ├─ Coordinación: Panel de Supervisión Territorial
│  │  ├─ Indicadores, cola urgente y cola de fichas incompletas
│  │  ├─ Equipo territorial: seis funcionarios
│  │  └─ Bandeja: búsqueda, filtros, orden, lista/cuadrícula, Excel/CSV
│  ├─ Asistente: Casos a mi Cargo
│  └─ Territorial: Mis Casos Territoriales
├─ Nuevo caso [Territorial / Coordinación]
│  ├─ Persona y contacto
│  ├─ Categoría, detalle condicional, atajos y descripción
│  └─ Titular, destinataria, observaciones, Guardar y Derivar
├─ Expediente
│  ├─ Antecedentes, estado, alertas, contacto, mapa, copia e impresión
│  ├─ Gestión/observación y bitácora
│  ├─ Inicio / devolución / cierre / reapertura, según estado y rol
│  ├─ Reasignación con motivo [supervisión]
│  ├─ Modal de edición básica
│  └─ Acceso a regularización de ficha
├─ Revisión Operativa de Cartera [Coordinación, modal]
│  └─ Selección → directiva → constatación → certificación → ejecución
├─ Mapa Georreferenciado
│  ├─ Cuatro controles de base/modo, agrupación, centrado y zoom
│  ├─ Búsqueda, estado y territorial
│  └─ Panel: En Mapa / Sin Ubicación → Abrir ficha
├─ Demanda: Mapa de calor de casos
│  ├─ Todos / Abiertos / Cerrados
│  ├─ Reconciliación de totales e inclusión de fichas en revisión
│  └─ Seis tarjetas de intensidad por territorial → detalle → expediente
├─ Administración Municipal [Usuarios, Coordinación]
│  ├─ Usuarios: alta, directorio, búsqueda, macrozona, Reset PIN
│  ├─ Normalizar casos legados / Importar anteriores [no ejecutados]
│  ├─ Categorías: alta y catálogo compartido
│  └─ Auditoría Claves: tabla de eventos
├─ Centro de notificaciones [dialog]
│  └─ Todas / No leídas, lectura, sonido, popups, prueba y expediente
└─ Mi perfil
   └─ Identidad y cambio de PIN
```

No se observaron sidebar global, breadcrumbs, herramientas de dibujo de polígonos, importación GIS, selector de capas temáticas ni parámetros de IA. No se afirma que nunca existan: no aparecieron en los recorridos accesibles probados.

## 3. Inventario completo de funcionalidades encontradas

La tabla registra **todo lo encontrado en el alcance de esta inspección**, incluyendo controles de escritura no ejecutados. Una fila puede representar instancias equivalentes: las seis tarjetas de equipo, los veinte resultados o las ocho cuentas del directorio conservan sus datos y acciones; no se reduce su contenido en la propuesta.

Clasificación: **Principal** para la tarea central; **Secundaria** para apoyos; **Avanzada** para configuración especializada; **Contextual** cuando depende de rol, estado o selección. Importancia y frecuencia son hipótesis explícitas. “No probado/no ejecutado” evita atribuir un resultado a una acción no realizada.

Catálogos conservados íntegramente:

- **12 categorías:** Adulto Mayor; Asistencia Social; Ayudas Técnicas Adulto Mayor; Evaluación Psicológica; Materiales y Techumbre; Orientación; Otra; Retiro de Árbol o Poda; Salud; Subsidio; Subsidio de Arriendo Emergencia; Vivienda.
- **6 macrozonas:** 1 Oriente; 2 Sur; 3 Centro Oriente; 4 Sur Oriente; 5 Centro Poniente; 6 Norponiente. Se conservan también las descripciones de sectores.
- **6 zonas territoriales** asociadas al equipo, **8 cuentas**, **3 roles** y el conjunto actual de destinatarias.
- **4 órdenes:** recientes, antiguos, urgentes/mayor tiempo sin gestión y alfabético.
- **4 directivas de revisión:** revisión de cartera priorizada; contacto urgente y coordinación; verificación y calendarización de visita; supervisión DECOM y actualización.
- **3 tipos de actualización profesional:** gestión, respuesta al equipo y derivación a otra unidad.
- **6 atajos de solicitud**, **6 atajos de gestión** y **4 plantillas de resolución**, registrados separadamente en las tablas.


### Acceso — 7 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| F01 | Selector de usuario (ocho cuentas) — select | Pantalla pública | Elegir identidad | Principal / Alta | Habitual | Modo listado | Sin selección → selección; envío vacío valida |
| F02 | Alternar listado/manual y regresar — botón | Pantalla pública | Cambiar método de identificación | Secundaria / Media | Ocasional | Ninguna | Listado → input manual enfocado → listado |
| F03 | Nombre manual — input | Pantalla pública | Identificar usuario no elegido en listado | Contextual / Alta | Cuando se activa el contexto | Modo manual | Oculto → visible; no se envió identidad manual |
| F04 | PIN — input de clave | Pantalla pública | Autenticar | Principal / Alta | Habitual | Identidad | Vacío → enmascarado al escribir |
| F05 | Visibilidad de PIN — botón iconográfico | Pantalla pública | Mostrar/ocultar clave según icono | Secundaria / Media | Ocasional | PIN | Visible sin nombre; efecto no probado |
| F06 | Ingresar al sistema — submit | Pantalla pública | Solicitar acceso | Principal / Alta | Habitual | Identidad + PIN | Activo → Verificando acceso… deshabilitado → panel del rol |
| F07 | Política de Clave Segura — información | Pantalla pública | Explicar primera clave y cambio anunciado | Contextual / Alta | Cuando se activa el contexto | Cuenta inicial/migrada | Visible → no se exigió cambio en tres ingresos probados |

### Navegación global — 10 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| N01 | Marca Casos Territoriales — botón | Encabezado | Orientación y acceso desde marca | Secundaria / Media | Ocasional | Sesión | Marca y contexto de rol visibles; acción no probada |
| N02 | Nuevo Caso / registrar nuevo caso — botón | Encabezado | Abrir ingreso de caso | Principal / Alta | Habitual | Rol territorial o coordinación | Visible → formulario |
| N03 | Casos — botón | Encabezado | Abrir bandeja | Principal / Alta | Habitual | Sesión | Visible → panel del rol |
| N04 | Mapa — botón | Encabezado | Abrir mapa georreferenciado | Principal / Alta | Habitual | Sesión | Visible → carga → mapa |
| N05 | Demanda (con contador en supervisión) — botón | Encabezado | Abrir carga territorial agregada | Secundaria / Media | Ocasional | Sesión; ancho disponible | Visible desktop → demanda; ausente en 390/430 px |
| N06 | Notificaciones y contador sin leer — botón | Encabezado | Abrir centro de avisos | Secundaria / Media | Ocasional | Sesión | Visible → dialog |
| N07 | Usuarios — botón | Encabezado | Administrar cuentas y catálogo | Avanzada / Media | Esporádica | Coordinación; ancho disponible | Visible desktop → administración; ausente en móvil |
| N08 | Mi perfil — botón | Encabezado | Consultar identidad y formulario de PIN | Secundaria / Media | Ocasional | Sesión | Visible → perfil |
| N09 | Cerrar sesión — botón | Encabezado | Terminar acceso | Secundaria / Media | Ocasional | Sesión | Sesión → formulario público |
| N10 | Identidad, rol, municipio y contexto — información | Encabezado | Entender alcance de la sesión | Principal / Alta | Habitual | Rol y viewport | Nombre/rol desktop; contexto abreviado en móvil |

### Panel por rol — 12 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| D01 | Registrar caso de equipo / Nuevo caso — botón | Inicio de Casos | Crear solicitud desde panel | Principal / Alta | Habitual | Coordinación/territorial | Visible según rol → formulario; equivalente al CTA global |
| D02 | Total ingresados y completas/en revisión — KPI botón | Inicio de Casos | Resumen y acceso a total | Principal / Alta | Habitual | Conjunto operativo del rol | 20 para Coordinación; 1 Asistente; 0 Territorial; no se probó clic en KPI |
| D03 | Pendientes — KPI botón | Inicio de Casos | Resumir casos por atender | Principal / Alta | Habitual | Conjunto del rol | Contador visible; clic en KPI no probado |
| D04 | En gestión — KPI botón | Inicio de Casos | Resumir casos activos | Principal / Alta | Habitual | Conjunto del rol | Contador visible; clic en KPI no probado |
| D05 | Cerrados — KPI botón | Inicio de Casos | Resumir casos resueltos | Secundaria / Media | Ocasional | Conjunto del rol | Contador visible; clic en KPI no probado |
| D06 | Alerta de urgencia + explicación de 7 días — aviso | Inicio de Casos | Identificar atraso y responsables | Contextual / Alta | Cuando se activa el contexto | Casos sin gestión; supervisión | 16 casos señalados → permanece como contexto |
| D07 | Ejecutar Revisión Operativa de cartera — botón | Inicio de Casos | Abrir revisión formal por lotes | Contextual / Alta | Cuando se activa el contexto | Cola urgente; Coordinación | Acceso visible; se abrió desde acción por caso, sin ejecutar |
| D08 | Ver cola urgente / Mostrando urgentes — botón | Inicio de Casos | Filtrar urgentes | Contextual / Alta | Cuando se activa el contexto | Cola urgente | 16 → muestra 16 y filtros activos |
| D09 | Aviso de fichas incompletas y segregación — aviso | Inicio de Casos | Explicar diferencia con demanda | Contextual / Alta | Cuando se activa el contexto | Al menos una ficha incompleta | 20 = 19 + 1; siempre visible en panel auditado |
| D10 | Completar y Validar Antecedentes — botón | Inicio de Casos | Acceder a regularización | Contextual / Alta | Cuando se activa el contexto | Ficha incompleta; Coordinación | Visible; regularización abierta por acción equivalente de tarjeta |
| D11 | Ver cola de revisión / Mostrando cola — botón | Inicio de Casos | Filtrar incompletas | Contextual / Alta | Cuando se activa el contexto | Cola de revisión | 20 → una ficha incompleta |
| D12 | Equipo territorial asignado (seis tarjetas) — botones + información | Inicio de Casos | Consultar carga por funcionario y zona | Secundaria / Media | Ocasional | Supervisión | Seis nombres, macrozonas, zonas y desgloses; clic de tarjeta no probado |

### Bandeja de casos — 30 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| L01 | Buscar casos por vecino/RUT/folio/territorial/profesional — input | Panel, bajo resumen/equipo | Encontrar expedientes | Principal / Alta | Habitual | Conjunto del rol | Vacío → búsqueda ficticia sin coincidencias → restablecer |
| L02 | Filtros avanzados — disclosure botón | Panel, bajo resumen/equipo | Abrir/cerrar filtros secundarios | Secundaria / Media | Ocasional | Bandeja | Colapsado inicialmente → cinco filtros; apertura persiste entre sesiones probadas |
| L03 | Ordenar casos (cuatro criterios) — select | Panel, bajo resumen/equipo | Ordenar por fecha/urgencia/nombre | Secundaria / Media | Ocasional | Resultados | Más recientes predeterminado; opciones inspeccionadas, orden alternativo no probado |
| L04 | Vista de lista — botón | Panel, bajo resumen/equipo | Mostrar filas | Secundaria / Media | Ocasional | Resultados | Predeterminada → retorno desde cuadrícula |
| L05 | Vista de cuadrícula — botón | Panel, bajo resumen/equipo | Mostrar tarjetas | Secundaria / Media | Ocasional | Resultados | Lista → cuadrícula con acciones iconográficas |
| L06 | Ver casos en el mapa — botón | Panel, bajo resumen/equipo | Cambiar representación | Secundaria / Media | Ocasional | Resultados | Visible; mapa inspeccionado desde menú global |
| L07 | Excel (.xlsx) — botón | Panel, bajo resumen/equipo | Exportar resultados | Secundaria / Media | Ocasional | Conjunto/alcance de exportación | Visible; no se descargó ni verificó contenido |
| L08 | CSV — botón | Panel, bajo resumen/equipo | Exportar resultados | Secundaria / Media | Ocasional | Conjunto/alcance de exportación | Visible; no se descargó ni verificó contenido |
| L09 | Todos — filtro botón | Panel, bajo resumen/equipo | Mostrar todos los estados | Principal / Alta | Habitual | Bandeja | 20 en supervisión; acción de limpiar recupera conjunto |
| L10 | Pendiente — filtro botón | Panel, bajo resumen/equipo | Filtrar pendientes | Principal / Alta | Habitual | Bandeja | Contador visible; estado Pendiente inspeccionado en expedientes |
| L11 | En gestión — filtro botón | Panel, bajo resumen/equipo | Filtrar activos | Principal / Alta | Habitual | Bandeja | 20 → 16, luego apertura de expediente |
| L12 | Cerrado — filtro botón | Panel, bajo resumen/equipo | Filtrar resueltos | Secundaria / Media | Ocasional | Bandeja | 20 → 2, luego apertura de expediente cerrado |
| L13 | Incompletos — filtro botón | Panel, bajo resumen/equipo | Filtrar calidad de ficha | Contextual / Alta | Cuando se activa el contexto | Coordinación | Visible; cola equivalente filtra una ficha |
| L14 | Solo completas / modo todos — toggle botón | Panel, bajo resumen/equipo | Incluir/excluir fichas en revisión | Contextual / Alta | Cuando se activa el contexto | Coordinación | Todos predeterminado; no se probó este toggle |
| L15 | Requieren atención — filtro botón | Panel, bajo resumen/equipo | Filtrar por atraso | Contextual / Alta | Cuando se activa el contexto | Coordinación | 16; equivalente a Ver cola urgente probado |
| L16 | Categoría (catálogo de doce) — select | Panel, bajo resumen/equipo | Filtrar tipo de derivación | Secundaria / Media | Ocasional | Filtros abiertos | Todas predeterminado; opciones inspeccionadas |
| L17 | Macrozona (seis) — select | Panel, bajo resumen/equipo | Filtrar área institucional | Secundaria / Media | Ocasional | Filtros abiertos | Todas → macrozona 3 seleccionada |
| L18 | Territorio/Zona (seis) — select | Panel, bajo resumen/equipo | Filtrar zona | Secundaria / Media | Ocasional | Filtros abiertos | Todos; no reduce opciones al seleccionar macrozona 3 |
| L19 | Ingresados desde — input fecha | Panel, bajo resumen/equipo | Acotar ingreso por fecha | Secundaria / Media | Ocasional | Filtros abiertos | Vacío; no se introdujo fecha |
| L20 | Asistente Social — select | Panel, bajo resumen/equipo | Filtrar destinataria | Contextual / Alta | Cuando se activa el contexto | Coordinación + filtros abiertos | Todas; una profesional disponible |
| L21 | Filtros activos y quitar individual — chips + botones | Panel, bajo resumen/equipo | Ver y retirar restricciones | Contextual / Alta | Cuando se activa el contexto | Al menos un filtro | Oculto → chip Estado/Macrozona y botón sin nombre |
| L22 | Limpiar todos los filtros — botón | Panel, bajo resumen/equipo | Restaurar búsqueda completa | Contextual / Alta | Cuando se activa el contexto | Filtros activos | Oculto → limpia conjunto; probado |
| L23 | Número mostrado y total operativo — información | Panel, bajo resumen/equipo | Entender alcance actual | Principal / Alta | Habitual | Búsqueda/filtros/rol | 20 total → 16 urgente, 1 incompleto, 0 sin coincidencias |
| L24 | Contenido de fila/tarjeta (folio, vecino, RUT enmascarado, categoría, estado, responsables, zona, fechas y descripción) — resultado | Panel, bajo resumen/equipo | Reconocer caso sin abrir | Principal / Alta | Habitual | Datos del caso | Lista extensa → cuadrícula con menos metadatos simultáneos |
| L25 | Ver expediente / seleccionar fila — botón | Panel, bajo resumen/equipo | Abrir caso | Principal / Alta | Habitual | Caso seleccionado | Bandeja → detalle, probado en tres estados |
| L26 | Mapa del caso — botón | Panel, bajo resumen/equipo | Ver posición individual | Contextual / Alta | Cuando se activa el contexto | Caso | Visible; mapa general probado, acceso por fila no probado |
| L27 | Completar ficha de tarjeta — botón | Panel, bajo resumen/equipo | Abrir regularización | Contextual / Alta | Cuando se activa el contexto | Incompleto + permiso | Tarjeta → modal, probado |
| L28 | Registrar Gestión de tarjeta — botón | Panel, bajo resumen/equipo | Acceder a registro de gestión | Contextual / Alta | Cuando se activa el contexto | Atraso + permiso | Visible; formulario equivalente inspeccionado en detalle |
| L29 | Revisión Operativa de tarjeta — botón | Panel, bajo resumen/equipo | Abrir revisión de ese expediente | Contextual / Alta | Cuando se activa el contexto | Atraso + Coordinación | Botón → modal con un caso seleccionado; no ejecutado |
| L30 | Vacío y Restablecer filtros — mensaje + botón | Panel, bajo resumen/equipo | Distinguir cero registros de cero coincidencias | Contextual / Alta | Cuando se activa el contexto | Cero resultados | Mensaje según motivo; restablecer recupera resultados |

### Registro de caso — 26 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| R01 | Contexto titular/zona y rol del formulario — información | Nuevo caso | Confirmar responsable institucional | Principal / Alta | Habitual | Rol | Territorial fijado desde sesión; Coordinación seleccionable |
| R02 | Territorial Titular a cargo — select | Nuevo caso | Asignar titular del caso | Contextual / Alta | Cuando se activa el contexto | Coordinación | Una titular precargada; seis opciones; no cambió asignación |
| R03 | Nombre completo del vecino — input | Nuevo caso | Identificar solicitante | Principal / Alta | Habitual | Ninguna | Vacío, límite 120 → error al envío vacío |
| R04 | RUT opcional — input | Nuevo caso | Identificar cuando disponible | Secundaria / Media | Ocasional | Ninguna | Vacío; no se ingresó RUT |
| R05 | Móvil (+56 9) — botón | Nuevo caso | Elegir formato móvil | Principal / Alta | Habitual | Contacto | Predeterminado; placeholder móvil |
| R06 | Fijo (+56 2) — botón | Nuevo caso | Elegir formato fijo | Secundaria / Media | Ocasional | Contacto | Móvil → placeholder fijo, probado |
| R07 | Correo — botón | Nuevo caso | Elegir formato correo | Secundaria / Media | Ocasional | Contacto | Móvil → placeholder correo, probado |
| R08 | Otro medio — botón | Nuevo caso | Registrar familiar/presencial | Secundaria / Media | Ocasional | Contacto | → placeholder alternativo, probado |
| R09 | Teléfono o medio de contacto y ayuda de formatos — input + ayuda | Nuevo caso | Registrar vía de contacto | Principal / Alta | Habitual | Tipo elegido | Vacío; sin label asociado detectado → error de obligatoriedad |
| R10 | Categoría de derivación (doce) — select | Nuevo caso | Clasificar necesidad | Principal / Alta | Habitual | Catálogo compartido | Asistencia Social → Otra y categorías de atajos |
| R11 | Derivar a Asistente Social — select | Nuevo caso | Elegir destinataria | Principal / Alta | Habitual | Profesionales disponibles | Una profesional precargada; selector conserva posibilidad |
| R12 | Detalle de la categoría — input | Nuevo caso | Precisar categoría Otra | Contextual / Alta | Cuando se activa el contexto | Categoría = Otra | Oculto → obligatorio visible |
| R13 | Alimentos / Mercadería — atajo botón | Nuevo caso | Insertar plantilla y categoría | Secundaria / Media | Ocasional | Descripción | → Asistencia Social y texto editable |
| R14 | Ficha RSH / Hogar — atajo botón | Nuevo caso | Insertar plantilla y categoría | Secundaria / Media | Ocasional | Descripción | → Orientación y texto editable |
| R15 | Salud / Medicamentos — atajo botón | Nuevo caso | Insertar plantilla y categoría | Secundaria / Media | Ocasional | Descripción | → Salud; agrega texto a descripción existente |
| R16 | Adulto Mayor — atajo botón | Nuevo caso | Insertar plantilla y categoría | Secundaria / Media | Ocasional | Descripción | → Adulto Mayor; agrega texto |
| R17 | Subsidio Cuentas — atajo botón | Nuevo caso | Insertar plantilla y categoría | Secundaria / Media | Ocasional | Descripción | → Subsidio; agrega texto |
| R18 | Vivienda / Cuadrilla — atajo botón | Nuevo caso | Insertar plantilla y categoría | Secundaria / Media | Ocasional | Descripción | → Vivienda; agrega texto |
| R19 | Descripción detallada de necesidad — textarea | Nuevo caso | Explicar solicitud | Principal / Alta | Habitual | Categoría/atajos | Vacío → texto acumulado o error vacío; sin label asociado |
| R20 | Contador 0/3000 caracteres — información | Nuevo caso | Orientar extensión | Secundaria / Media | Ocasional | Descripción | 0 → 130 con primer atajo observado |
| R21 | Observaciones iniciales opcionales — textarea | Nuevo caso | Añadir contexto a destinataria | Secundaria / Media | Ocasional | Ninguna | Vacío; maxLength 1500; no se escribió |
| R22 | Volver a casos — botón | Nuevo caso | Salir de registro | Secundaria / Media | Ocasional | Formulario | Visible; no se probó con borrador completo |
| R23 | Cancelar — botón | Nuevo caso | Salir sin guardar | Secundaria / Media | Ocasional | Formulario | → bandeja; descartó cambios locales de atajos |
| R24 | Guardar y Derivar Caso — submit | Nuevo caso | Validar y crear derivación | Principal / Alta | Habitual | Obligatorios | Activo → envío vacío muestra tres errores; guardado no ejecutado |
| R25 | Resumen de errores con enlaces a campos — aviso + botones | Nuevo caso | Corregir campos pendientes | Contextual / Alta | Cuando se activa el contexto | Envío inválido | Oculto → tres requerimientos y mensajes por campo |
| R26 | Disponibilidad de servicio institucional — estado | Nuevo caso | Mostrar comprobación previa | Contextual / Alta | Cuando se activa el contexto | Carga de formulario | Verificando servicios Firebase… → desaparece |

### Expediente — 37 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| E01 | Identidad del expediente, categoría, ingreso y autor — información | Detalle del caso | Orientar sobre caso abierto | Principal / Alta | Habitual | Caso | Visible según caso, probado sin copiar datos personales al informe |
| E02 | Estado y mensaje de atención — información | Detalle del caso | Comprender etapa y permiso | Principal / Alta | Habitual | Rol + estado | Pendiente/En gestión/Cerrado con avisos diferentes |
| E03 | Iniciar Gestión del Caso — botón | Detalle del caso | Pasar Pendiente a En gestión | Contextual / Alta | Cuando se activa el contexto | Asistente asignada + Pendiente | Visible en Asistente; no ejecutado |
| E04 | Devolver a Pendiente — botón | Detalle del caso | Suspender/devolver con motivo | Contextual / Alta | Cuando se activa el contexto | En gestión + permiso | Visible en Coordinación; no ejecutado |
| E05 | Alerta de escalamiento, nivel, fecha y responsables — aviso | Detalle del caso | Actuar sobre atraso | Contextual / Alta | Cuando se activa el contexto | Sin gestión >7 días | Visible en En gestión atrasado |
| E06 | Registrar Gestión en Bitácora (atajo superior) — botón | Detalle del caso | Acceder al registro dentro del detalle | Contextual / Alta | Cuando se activa el contexto | Atraso + permiso | Visible; no se probó desplazamiento del atajo |
| E07 | WhatsApp — botón | Detalle del caso | Contacto externo con vecino | Secundaria / Media | Ocasional | Contacto disponible según implementación | Visible incluso sin contacto; no se activó ni envió |
| E08 | Ver en Mapa — botón | Detalle del caso | Ver localización del caso | Secundaria / Media | Ocasional | Caso | Visible; mapa inspeccionado desde menú |
| E09 | Copiar Ficha — botón | Detalle del caso | Copiar contenido | Secundaria / Media | Ocasional | Caso | Visible; no se copió al portapapeles |
| E10 | Imprimir — botón | Detalle del caso | Imprimir/exportar ficha | Secundaria / Media | Ocasional | Caso | Visible; no se abrió impresión |
| E11 | Antecedentes: vecino/RUT/contacto/categoría/descripción/zona/profesional — información | Detalle del caso | Consultar datos del caso | Principal / Alta | Habitual | Caso | Lista de términos; RUT íntegro en detalle, enmascarado en bandeja |
| E12 | Editar Antecedentes — botón | Detalle del caso | Abrir edición básica | Contextual / Alta | Cuando se activa el contexto | Caso abierto + permiso | → modal; ausente en cerrado inspeccionado |
| E13 | Aviso de ficha incompleta y motivo — aviso | Detalle del caso | Identificar datos por regularizar | Contextual / Alta | Cuando se activa el contexto | Incompleto | Visible en Pendiente incompleto |
| E14 | Completar / Corregir Ficha — botón | Detalle del caso | Acceder a corrección | Contextual / Alta | Cuando se activa el contexto | Incompleto + permiso | Visible; modal equivalente probado desde bandeja |
| E15 | Nueva Asistente Social — select | Detalle del caso | Elegir reasignación | Contextual / Alta | Cuando se activa el contexto | Coordinación + caso abierto | Sin selección; una opción disponible |
| E16 | Motivo de reasignación — textarea | Detalle del caso | Justificar cambio | Contextual / Alta | Cuando se activa el contexto | Coordinación + reasignación | Vacío; no enviado |
| E17 | Guardar cambio de profesional — submit | Detalle del caso | Registrar reasignación y motivo | Contextual / Alta | Cuando se activa el contexto | Selección + motivo | Activo inicialmente; no ejecutado |
| E18 | Tipo de actualización (gestión/respuesta/derivación) — select | Detalle del caso | Definir registro profesional | Contextual / Alta | Cuando se activa el contexto | Asistente + caso abierto | Gestión → derivación cambia placeholder |
| E19 | Observación o gestión profesional — textarea | Detalle del caso | Describir actuación/comentario | Principal / Alta | Habitual | Rol + caso abierto | Vacío → submit deshabilitado; no se registró |
| E20 | Atajo contacto telefónico realizado — botón | Detalle del caso | Insertar texto editable en gestión | Secundaria / Media | Ocasional | Registro abierto | Visible; no se añadió gestión ficticia |
| E21 | Atajo visita a domicilio efectuada — botón | Detalle del caso | Insertar texto editable en gestión | Secundaria / Media | Ocasional | Registro abierto | Visible; no se añadió gestión ficticia |
| E22 | Atajo ficha social recibida — botón | Detalle del caso | Insertar texto editable en gestión | Secundaria / Media | Ocasional | Registro abierto | Visible; no ejecutado |
| E23 | Atajo derivación a unidad municipal — botón | Detalle del caso | Insertar texto editable en gestión | Secundaria / Media | Ocasional | Registro abierto | Visible; no ejecutado |
| E24 | Atajo espera de antecedentes — botón | Detalle del caso | Insertar texto editable en gestión | Secundaria / Media | Ocasional | Registro abierto | Visible; no ejecutado |
| E25 | Atajo sin moradores — botón | Detalle del caso | Insertar texto editable en gestión | Secundaria / Media | Ocasional | Registro abierto | Visible; no ejecutado |
| E26 | Registrar en Bitácora — submit | Detalle del caso | Guardar actuación con autor y fecha | Principal / Alta | Habitual | Texto + permiso | Deshabilitado vacío; no se guardó |
| E27 | Resolver y Finalizar: explicación — información | Detalle del caso | Comprender cierre | Contextual / Alta | Cuando se activa el contexto | Asistente + caso abierto | Texto afirma cierre definitivo aunque ciclo contempla reapertura |
| E28 | Plantilla requerimiento resuelto — botón | Detalle del caso | Insertar resolución editable | Secundaria / Media | Ocasional | Resolución | Visible; no ejecutado |
| E29 | Plantilla canasta entregada — botón | Detalle del caso | Insertar resolución editable | Secundaria / Media | Ocasional | Resolución | Visible; no ejecutado |
| E30 | Plantilla subsidio tramitado — botón | Detalle del caso | Insertar resolución editable | Secundaria / Media | Ocasional | Resolución | Visible; no ejecutado |
| E31 | Plantilla atención técnica ejecutada — botón | Detalle del caso | Insertar resolución editable | Secundaria / Media | Ocasional | Resolución | Visible; no ejecutado |
| E32 | Resultado o solución entregada — textarea | Detalle del caso | Justificar resolución | Contextual / Alta | Cuando se activa el contexto | Asistente + caso abierto | Vacío; no se escribió |
| E33 | Marcar Caso como Resuelto y Cerrado — submit | Detalle del caso | Cerrar formalmente | Contextual / Alta | Cuando se activa el contexto | Resolución + permiso | Deshabilitado vacío; no ejecutado |
| E34 | Reabrir Expediente a En gestión — botón | Detalle del caso | Reactivar con justificación anunciada | Contextual / Alta | Cuando se activa el contexto | Cerrado + Coordinación/Asistente | Visible en cerrado; no ejecutado ni formulario posterior comprobado |
| E35 | Historial y bitácora con conteo e inmutabilidad — lista | Detalle del caso | Consultar trazabilidad | Principal / Alta | Habitual | Caso | Cargando… → ingreso inicial; cerrado muestra Registro Inmutable |
| E36 | Ciclo de vida y transiciones — información | Detalle del caso | Explicar Pendiente/Gestión/Cierre/Reapertura | Secundaria / Media | Ocasional | Ninguna | Cuatro etapas visibles al pie |
| E37 | Volver a casos — botón | Detalle del caso | Regresar a bandeja | Secundaria / Media | Ocasional | Detalle | → bandeja con filtros conservados |

### Edición básica — 15 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| B01 | Identificador inmutable y explicación — input deshabilitado + ayuda | Modal Editar Antecedentes Básicos | Mantener folio trazable | Principal / Alta | Habitual | Caso | Precargado bloqueado |
| B02 | Nombre vecino/solicitante — input | Modal Editar Antecedentes Básicos | Corregir identidad | Principal / Alta | Habitual | Caso abierto | Precargado; no modificado |
| B03 | RUT — input | Modal Editar Antecedentes Básicos | Corregir identificador personal | Secundaria / Media | Ocasional | Caso abierto | Precargado/vacío; no modificado |
| B04 | Teléfono/contacto — input | Modal Editar Antecedentes Básicos | Corregir vía de contacto | Principal / Alta | Habitual | Caso abierto | Precargado/vacío; no modificado |
| B05 | Categoría (doce) — select | Modal Editar Antecedentes Básicos | Corregir clasificación | Principal / Alta | Habitual | Catálogo | Precargada |
| B06 | Subcategoría/detalle — input | Modal Editar Antecedentes Básicos | Precisar requerimiento | Secundaria / Media | Ocasional | Categoría | Disponible también fuera de Otra |
| B07 | Descripción — textarea | Modal Editar Antecedentes Básicos | Corregir necesidad | Principal / Alta | Habitual | Caso | Precargada |
| B08 | Territorio/Zona — input | Modal Editar Antecedentes Básicos | Corregir zona textual | Principal / Alta | Habitual | Caso | Disponible para edición; no modificado |
| B09 | Centro Comunitario/Referencia — input | Modal Editar Antecedentes Básicos | Completar referencia | Secundaria / Media | Ocasional | Caso | Disponible; no modificado |
| B10 | Territorial Titular Responsable — select | Modal Editar Antecedentes Básicos | Corregir asignación | Contextual / Alta | Cuando se activa el contexto | Supervisión | Precargado + opción sin territorial; seis macrozonas |
| B11 | Aviso de integridad, fecha/hora/autor — información | Modal Editar Antecedentes Básicos | Explicar trazabilidad de cambios | Principal / Alta | Habitual | Guardado | Visible antes de editar |
| B12 | Asignación precargada y preservación — información | Modal Editar Antecedentes Básicos | Evitar cambios involuntarios de titular | Contextual / Alta | Cuando se activa el contexto | Asignación existente | Visible; no se guardó |
| B13 | Cancelar — botón | Modal Editar Antecedentes Básicos | Cerrar sin cambios | Secundaria / Media | Ocasional | Modal | → expediente, probado |
| B14 | Guardar Cambios — submit | Modal Editar Antecedentes Básicos | Persistir edición auditada | Principal / Alta | Habitual | Validación | Visible; no ejecutado |
| B15 | Cerrar ✕ — botón | Modal Editar Antecedentes Básicos | Cerrar modal | Secundaria / Media | Ocasional | Modal | Nombre accesible literal ✕; no probado |

### Regularización — 13 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| C01 | Expediente, problemas y explicación de calidad — información | Modal Completar y Validar Ficha | Entender motivo de revisión | Principal / Alta | Habitual | Ficha incompleta | Lista de falta de identidad; anuncia ubicación válida |
| C02 | Nombre completo — input | Modal Completar y Validar Ficha | Completar identidad | Principal / Alta | Habitual | Ficha | Vacío aun existiendo nombre genérico; no ingresado |
| C03 | RUT — input | Modal Completar y Validar Ficha | Completar identificación opcional | Secundaria / Media | Ocasional | Ficha | Vacío |
| C04 | Teléfono/contacto — input | Modal Completar y Validar Ficha | Completar contacto | Principal / Alta | Habitual | Ficha | Vacío |
| C05 | Territorial a cargo — select | Modal Completar y Validar Ficha | Confirmar titular | Principal / Alta | Habitual | Catálogo de seis | Sin selección pese a titular visible en ficha; no elegido |
| C06 | Zona/Territorio institucional — input | Modal Completar y Validar Ficha | Mostrar/asignar zona canónica | Contextual / Alta | Cuando se activa el contexto | Titular | Zona existente precargada; ayuda indica asignación automática |
| C07 | Macrozona asignada — input | Modal Completar y Validar Ficha | Mostrar/asignar macrozona canónica | Contextual / Alta | Cuando se activa el contexto | Titular | Macrozona existente precargada |
| C08 | Fecha de origen/detección — input fecha | Modal Completar y Validar Ficha | Establecer antigüedad real | Principal / Alta | Habitual | Regularización | 2026-10-02 precargada; no se confirmó |
| C09 | Fecha de última gestión real — input fecha | Modal Completar y Validar Ficha | Establecer gestión efectiva | Principal / Alta | Habitual | Origen; >= origen según ayuda | 2026-10-02 precargada; no se confirmó |
| C10 | Fecha de carga en BD — información | Modal Completar y Validar Ficha | Distinguir carga de origen | Secundaria / Media | Ocasional | Caso | 01-10-2026 visible |
| C11 | Cancelar — botón | Modal Completar y Validar Ficha | Cerrar sin regularizar | Secundaria / Media | Ocasional | Modal | → bandeja, probado |
| C12 | Completar y Regularizar Ficha — submit | Modal Completar y Validar Ficha | Guardar antecedentes validados | Principal / Alta | Habitual | Requeridos | Deshabilitado inicialmente; no ejecutado |
| C13 | Cerrar iconográfico — botón | Modal Completar y Validar Ficha | Cerrar modal | Secundaria / Media | Ocasional | Modal | Sin nombre accesible en snapshot; no probado |

### Revisión operativa — 10 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| O01 | Casos seleccionados, folio, titular y antigüedad — checkboxes + listado | Modal Revisión Operativa de Cartera | Definir alcance de revisión | Principal / Alta | Habitual | Cartera disponible | Uno seleccionado desde fila; también lista un caso al día |
| O02 | Seleccionar todos (16) — botón | Modal Revisión Operativa de Cartera | Seleccionar cartera urgente | Secundaria / Media | Ocasional | Casos urgentes | Visible; no probado |
| O03 | Deseleccionar — botón | Modal Revisión Operativa de Cartera | Vaciar selección | Secundaria / Media | Ocasional | Selección | Visible; no probado |
| O04 | Directiva/Resolución (cuatro) — select | Modal Revisión Operativa de Cartera | Definir instrucción formal | Principal / Alta | Habitual | Selección | Revisión priorizada por defecto; cuatro opciones inspeccionadas |
| O05 | Observaciones y constatación — textarea | Modal Revisión Operativa de Cartera | Documentar diligencia efectiva | Principal / Alta | Habitual | Selección/directiva | Precargada con afirmaciones de revisión efectuada; no enviada |
| O06 | Certificación de probidad administrativa — checkbox | Modal Revisión Operativa de Cartera | Confirmar revisión efectivamente realizada | Principal / Alta | Habitual | Actuación real | Sin marcar; no se certificó |
| O07 | Cancelar — botón | Modal Revisión Operativa de Cartera | Cerrar sin asentar revisión | Secundaria / Media | Ocasional | Modal | → bandeja, probado |
| O08 | Ejecutar Revisión Operativa con número — submit | Modal Revisión Operativa de Cartera | Registrar revisión en bitácoras | Principal / Alta | Habitual | Selección + observaciones + certificación | Deshabilitado inicialmente; no ejecutado |
| O09 | Cerrar iconográfico — botón | Modal Revisión Operativa de Cartera | Cerrar modal | Secundaria / Media | Ocasional | Modal | Sin nombre en snapshot; no probado |
| O10 | Directiva institucional y explicación de registro inmutable — información | Modal Revisión Operativa de Cartera | Comprender consecuencias | Principal / Alta | Habitual | Revisión | Visible |

### Mapa georreferenciado — 24 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| M01 | Volver a lista / Volver — botón | Mapa | Regresar a casos | Secundaria / Media | Ocasional | Mapa | Visible; retorno por menú Casos probado |
| M02 | Título, georreferenciados y carga optimizada — información | Mapa | Entender cobertura de mapa | Principal / Alta | Habitual | Datos + filtros | 20 de 20; filtro Cerrado muestra 2 de 20 |
| M03 | Rápido (CDN) — botón de capa/modo | Mapa | Elegir modo rápido | Avanzada / Media | Esporádica | Mapa | Predeterminado |
| M04 | Estándar — botón de capa/modo | Mapa | Elegir base estándar | Avanzada / Media | Esporádica | Mapa | Cambio probado; no se midió tiempo de teselas |
| M05 | OSM Contraste / Contraste — botón de capa | Mapa | Cambiar fondo cartográfico | Secundaria / Media | Ocasional | Mapa | Cambio probado |
| M06 | Satélite — botón de capa | Mapa | Cambiar fondo a imagen satelital | Secundaria / Media | Ocasional | Mapa | Cambio probado |
| M07 | Agrupar Sí/No — toggle | Mapa | Agrupar marcadores | Secundaria / Media | Ocasional | Mapa | Sí → No con veinte marcadores; luego Sí al reabrir vista |
| M08 | Centrar — botón | Mapa | Reencuadrar casos | Secundaria / Media | Ocasional | Casos filtrados | Visible; no se probó |
| M09 | Buscar vecino/caso/dirección — input | Mapa | Encontrar ubicación | Principal / Alta | Habitual | Datos de mapa | Vacío; no se probó texto en mapa |
| M10 | Estado del caso — select | Mapa | Filtrar representación | Principal / Alta | Habitual | Mapa | Todos → Cerrado, conteos 2 |
| M11 | Territorial responsable — select | Mapa | Acotar titular | Secundaria / Media | Ocasional | Seis territoriales | Todos; opciones inspeccionadas |
| M12 | Total, en mapa, sin ubicación y estados — leyenda + conteos | Mapa | Interpretar cobertura | Principal / Alta | Habitual | Filtros | Total 20 permanece mientras En mapa cambia a 2 |
| M13 | Marcador agrupado con número — botón GIS | Mapa | Explorar concentración | Contextual / Alta | Cuando se activa el contexto | Agrupación + proximidad | Grupos 2/4/5; expansión por clic no probada |
| M14 | Marcador individual y tooltip — botón GIS + información | Mapa | Identificar caso | Contextual / Alta | Cuando se activa el contexto | No agrupado/zoom | Folios visibles; clic probado sin verificar apertura de ficha |
| M15 | Zoom in — botón GIS | Mapa | Acercar vista | Secundaria / Media | Ocasional | Mapa | Visible; no probado |
| M16 | Zoom out — botón GIS | Mapa | Alejar vista | Secundaria / Media | Ocasional | Mapa | Visible; no probado |
| M17 | Atribuciones Leaflet, Esri, OSM y ODbL — enlaces + información | Mapa | Conservar créditos y licencia cartográfica | Secundaria / Media | Ocasional | Capa elegida | Atribución cambia con capa; no se siguieron enlaces externos |
| M18 | Ocultar/Mostrar lista lateral — toggle botón | Mapa | Liberar espacio del mapa | Principal / Alta | Habitual | Mapa | Panel abierto → oculto; mapa 30.4→350.4 px a 390 px |
| M19 | En Mapa con contador — tab botón | Mapa | Listar georreferenciados | Principal / Alta | Habitual | Panel abierto | 20 entradas → retorna de Sin Ubicación |
| M20 | Sin Ubicación con contador — tab botón | Mapa | Listar casos sin coordenadas válidas | Contextual / Alta | Cuando se activa el contexto | Panel abierto | 0 → explicación y estado vacío |
| M21 | Lista lateral: folio, estado, vecino, dirección/referencia y titular — resultado | Mapa | Consultar casos relacionados con mapa | Principal / Alta | Habitual | Filtros + panel | Panel de 320 px observado en móvil |
| M22 | Abrir ficha de lista lateral — botón | Mapa | Acceder al expediente | Principal / Alta | Habitual | Caso de panel | Visible; expediente probado desde bandeja |
| M23 | Información de motor, elementos en vista y CDN — información | Mapa | Diagnóstico de render/cobertura | Avanzada / Media | Esporádica | Mapa | Visible al pie; conteos cambian |
| M24 | Cargando mapa y verificación de capas — estado | Mapa | Mostrar espera del mapa | Contextual / Alta | Cuando se activa el contexto | Ingreso a mapa | Texto de carga → mapa; no skeleton |

### Demanda agregada — 12 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| T01 | Título, propósito agregado y privacidad territorial — información | Demanda | Explicar qué representa intensidad | Principal / Alta | Habitual | Datos agregados | Aclara cantidad por territorial y ausencia de domicilios |
| T02 | Todos — filtro botón | Demanda | Incluir todos los estados | Principal / Alta | Habitual | Demanda | 19 por defecto; 20 con revisión incluida |
| T03 | Abiertos — filtro botón | Demanda | Filtrar pendientes/en gestión | Principal / Alta | Habitual | Demanda | 17 → 18 al incluir revisión; probado |
| T04 | Cerrados — filtro botón | Demanda | Filtrar resueltos | Secundaria / Media | Ocasional | Demanda | 2; opción inspeccionada |
| T05 | Reconciliación panel/demanda y conteos — información | Demanda | Explicar 20 operativos vs 19 completos | Principal / Alta | Habitual | Calidad + filtro | Texto cambia con inclusión pero badge Demanda analizada permanece 19 |
| T06 | Incluir/Excluir en revisión — toggle botón | Demanda | Ampliar muestra con incompletos | Avanzada / Media | Esporádica | Una ficha en revisión | 19→20; leyenda y explicación de inclusión |
| T07 | Regularizar ficha indicada — botón | Demanda | Corregir origen de exclusión | Contextual / Alta | Cuando se activa el contexto | Ficha incompleta + permiso | Visible; modal equivalente probado desde bandeja |
| T08 | Escala Baja–Alta y contador de vista — leyenda | Demanda | Leer intensidad y muestra | Principal / Alta | Habitual | Filtro | 19 → 18 con Abiertos e inclusión |
| T09 | Territorial (seis tarjetas de intensidad) — botones visuales | Demanda | Elegir zona/responsable agregado | Principal / Alta | Habitual | Filtro | Primer territorial seleccionado; tamaño/color por cantidad |
| T10 | Detalle territorial, zona y estados — panel información | Demanda | Inspeccionar grupo seleccionado | Contextual / Alta | Cuando se activa el contexto | Selección territorial | Primer grupo con 0/7/1 → 0/7/0 en Abiertos |
| T11 | Folios/categoría/estado en detalle territorial — botones | Demanda | Abrir expediente del grupo | Contextual / Alta | Cuando se activa el contexto | Selección + filtro | Ocho → siete en Abiertos; no se abrió desde este panel |
| T12 | Cargando mapa territorial — estado | Demanda | Mostrar espera de vista agregada | Contextual / Alta | Cuando se activa el contexto | Ingreso a Demanda | Texto de carga → tarjetas de intensidad |

### Administración municipal — 26 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| A01 | Volver a casos — botón | Usuarios / Administración | Regresar a bandeja | Secundaria / Media | Ocasional | Administración | Visible; probado |
| A02 | Usuarios (8) — tab botón | Usuarios / Administración | Administrar personal | Avanzada / Media | Esporádica | Coordinación | Inicial activo; ocho cuentas |
| A03 | Categorías (12) — tab botón | Usuarios / Administración | Administrar catálogo | Avanzada / Media | Esporádica | Coordinación | → catálogo y alta de categoría |
| A04 | Auditoría Claves (0) — tab botón | Usuarios / Administración | Consultar trazabilidad de credenciales | Avanzada / Media | Esporádica | Coordinación | → tabla vacía |
| A05 | Nombre y Apellido de usuario — input | Usuarios / Administración | Identificar nueva cuenta | Avanzada / Media | Esporádica | Creación | Vacío; no se creó |
| A06 | Rol Institucional (tres) — select | Usuarios / Administración | Definir rol | Avanzada / Media | Esporádica | Creación | Territorial → Asistente oculta bloque territorial |
| A07 | Supervisor a cargo — select | Usuarios / Administración | Definir supervisión | Contextual / Alta | Cuando se activa el contexto | Rol Territorial | Visible con Sin supervisor/Coordinación; oculto para Asistente |
| A08 | Macrozona de fiscalización/trabajo (seis) — select | Usuarios / Administración | Definir ámbito territorial | Contextual / Alta | Cuando se activa el contexto | Rol Territorial | Sin selección; seis zonas con sectores |
| A09 | Territorio/Zona de usuario — input | Usuarios / Administración | Nombrar zona | Contextual / Alta | Cuando se activa el contexto | Rol Territorial | Vacío; oculto para Asistente |
| A10 | Centro de usuario — input | Usuarios / Administración | Definir referencia comunitaria | Contextual / Alta | Cuando se activa el contexto | Rol Territorial | Vacío; oculto para Asistente |
| A11 | Crear usuario con clave inicial — submit | Usuarios / Administración | Crear cuenta | Avanzada / Media | Esporádica | Requeridos + permisos | Visible; no se creó ni expandió acceso |
| A12 | Directorio de usuarios con rol/zona/macrozona — lista información | Usuarios / Administración | Consultar ocho funcionarios | Avanzada / Media | Esporádica | Coordinación | Ocho registros; sin editar nombres |
| A13 | Buscar funcionario por nombre o rol — input | Usuarios / Administración | Encontrar usuario | Avanzada / Media | Esporádica | Directorio | Vacío; no probado |
| A14 | Reset PIN — botón | Usuarios / Administración | Restablecer credencial | Avanzada / Media | Esporádica | Coordinación + usuario | Visible por cuenta; no activado |
| A15 | Cambiar macrozona — botón | Usuarios / Administración | Editar ámbito de territorial | Contextual / Alta | Cuando se activa el contexto | Cuenta Territorial | → edición inline con select, Guardar y Cancelar |
| A16 | Nueva macrozona / Sin Macrozona — select | Usuarios / Administración | Seleccionar nueva área | Contextual / Alta | Cuando se activa el contexto | Edición inline | Macrozona actual precargada; no cambiada |
| A17 | Guardar macrozona — submit | Usuarios / Administración | Persistir cambio de área | Contextual / Alta | Cuando se activa el contexto | Edición inline | Visible; no ejecutado |
| A18 | Cancelar macrozona — botón | Usuarios / Administración | Salir sin cambios | Contextual / Alta | Cuando se activa el contexto | Edición inline | → directorio, probado |
| A19 | Normalizar casos legados — botón | Usuarios / Administración | Regularizar registros históricos | Avanzada / Media | Esporádica | Coordinación | Visible; no activado por posible escritura |
| A20 | Importar anteriores — botón | Usuarios / Administración | Incorporar registros históricos | Avanzada / Media | Esporádica | Coordinación | Visible; no activado; flujo interno no inspeccionado |
| A21 | Nombre de nueva categoría — input | Usuarios / Administración | Definir categoría | Avanzada / Media | Esporádica | Catálogo | Vacío |
| A22 | Agregar categoría de derivación — submit | Usuarios / Administración | Ampliar catálogo común | Avanzada / Media | Esporádica | Nombre + permisos | Visible; no ejecutado |
| A23 | Catálogo unificado (doce) y explicación de uso compartido — información | Usuarios / Administración | Consultar valores válidos | Avanzada / Media | Esporádica | Catálogo | Doce nombres, compartidos con registro/edición/filtros |
| A24 | Tratamiento/unificación de valores históricos — información | Usuarios / Administración | Explicar homologación | Avanzada / Media | Esporádica | Datos históricos | Incluye término técnico canonicalizeCategory en interfaz |
| A25 | Tabla auditoría: fecha, acción, objetivo, autor, motivo — tabla | Usuarios / Administración | Consultar eventos de PIN | Avanzada / Media | Esporádica | Eventos disponibles | Cinco columnas; sin eventos |
| A26 | No hay registros de auditoría — estado vacío | Usuarios / Administración | Explicar ausencia de eventos | Contextual / Alta | Cuando se activa el contexto | Tabla vacía | Visible; no se generó evento |

### Notificaciones — 10 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| P01 | Título y conteo sin leer — información | Dialog Centro de notificaciones | Entender volumen de avisos | Principal / Alta | Habitual | Sesión | 27 Coordinación; 7 Asistente; 5 Territorial |
| P02 | Marcar leídas — botón | Dialog Centro de notificaciones | Cambiar estado de lectura | Secundaria / Media | Ocasional | Avisos | Visible; no ejecutado |
| P03 | Cerrar panel — botón | Dialog Centro de notificaciones | Retornar a vista subyacente | Secundaria / Media | Ocasional | Dialog | → vista previa, probado |
| P04 | Sonido ON — toggle botón | Dialog Centro de notificaciones | Preferencia de audio | Avanzada / Media | Esporádica | Notificaciones | ON; no cambiado |
| P05 | Habilitar Popups — botón | Dialog Centro de notificaciones | Permitir avisos emergentes | Avanzada / Media | Esporádica | Preferencia/posible permiso | Visible; no activado |
| P06 | Probar Popup — botón | Dialog Centro de notificaciones | Comprobar notificación | Secundaria / Media | Ocasional | Centro abierto | Visible; no activado |
| P07 | Todas con contador — tab botón | Dialog Centro de notificaciones | Ver avisos completos | Principal / Alta | Habitual | Avisos | 27 Coordinación; selección alternativa no probada |
| P08 | No leídas con contador — tab botón | Dialog Centro de notificaciones | Ver pendientes de lectura | Principal / Alta | Habitual | Avisos | 27 Coordinación; selección alternativa no probada |
| P09 | Tarjeta de aviso: folio, fecha, vecino, categoría, responsables y Ver expediente — acción + información | Dialog Centro de notificaciones | Acceder al caso avisado | Principal / Alta | Habitual | Aviso | 27 entradas incluyendo pruebas históricas; no se abrió ni marcó leída |
| P10 | Sincronización en vivo Firebase Firestore — información | Dialog Centro de notificaciones | Explicar actualización | Avanzada / Media | Esporádica | Centro abierto | Texto técnico visible al pie |

### Perfil — 6 entradas

| ID | Elemento / tipo | Ubicación actual | Función | Clase / importancia | Frecuencia probable | Dependencia | Estado inicial y posterior comprobado |
|---|---|---|---|---|---|---|---|
| U01 | Identidad, rol y territorio — información | Mi perfil | Confirmar sesión | Principal / Alta | Habitual | Usuario | Precargado |
| U02 | Clave actual — input clave | Mi perfil | Autorizar cambio de PIN | Avanzada / Media | Esporádica | Cambio voluntario | Vacío; no introducido |
| U03 | Nueva clave de 4 a 12 dígitos — input clave | Mi perfil | Definir PIN | Avanzada / Media | Esporádica | Cambio voluntario | Vacío; no introducido |
| U04 | Repetir nueva clave — input clave | Mi perfil | Confirmar PIN | Avanzada / Media | Esporádica | Nueva clave | Vacío; no introducido |
| U05 | Guardar nueva clave — submit | Mi perfil | Cambiar credencial | Avanzada / Media | Esporádica | Actual + nueva + confirmación | Visible; no ejecutado |
| U06 | Volver a casos — botón | Mi perfil | Regresar a bandeja | Secundaria / Media | Ocasional | Perfil | Visible |


## 4. Auditoría UX/UI

La severidad expresa impacto observado o riesgo directo de la interfaz. Las causas técnicas que no se comprobaron se identifican como hipótesis.

| ID | Severidad | Observación directa | Efecto | Cambio justificado |
|---|---|---|---|---|
| H01 | Crítico | Encabezado de 573 px en viewport 390/430; 1080 px de documento en 768/1024. Demanda y Usuarios desaparecen en móvil | Navegación incompleta y controles fuera de pantalla | Menú adaptable con todos los accesos permitidos; evitar ancho mínimo del encabezado |
| H02 | Crítico | Mapa de 30,4 px junto a panel fijo de 320 px en 390 px; alto 257,5 px | La tarea cartográfica no es utilizable con el panel abierto | Panel superpuesto o vista alternativa Lista; lienzo a ancho completo |
| H03 | Alto | Tras salir de Coordinación con Incompletos y entrar como Asistente, quedó ese filtro activo; 0 de 1 casos visibles. Restablecer recuperó el caso | El nuevo usuario puede creer que no tiene trabajo | Estado de filtros por cuenta/rol y aviso de restauración |
| H04 | Alto | Revisión operativa trae texto que afirma revisión “efectuada” y constatación antes de completar la acción; certificación inicial desmarcada | Facilita registrar una afirmación que el usuario todavía debe comprobar | Conservar texto como plantilla editable y explicada; exigir constatación real y revisión final |
| H05 | Alto | Regularización precarga origen y última gestión real con 2026-10-02; carga BD visible 01-10-2026, fecha local del usuario 1 de octubre | Fechas por defecto pueden confundirse con hechos históricos | Usar datos existentes verificados y confirmar fechas reales; revisar zona horaria |
| H06 | Alto | Nuevo caso de Coordinación trae titular precargada. Regularización muestra titular sin selección aunque ficha ya tiene uno | Asignación accidental o esfuerzo de reconciliación | Mostrar origen del valor; precargar asignación existente y pedir elección explícita cuando corresponda |
| H07 | Medio | Cinco atajos consecutivos añadieron descripciones y cambiaron categoría al último atajo | Descripción compuesta y clasificación final pueden divergir | Explicar “Agregar texto y cambiar categoría”; ofrecer deshacer y revisión del conjunto |
| H08 | Alto | PIN: botón 18×18 sin texto, aria-label ni title. Contacto y descripción de registro sin label asociado. Campos de regularización sin asociación/aria-label | Nombres ambiguos, dependencia de placeholders y selección difícil | Labels persistentes asociados, nombre dinámico del botón y áreas táctiles amplias |
| H09 | Medio | Se observaron texto pequeño, colores suaves y transparencias; no se midió contraste completo | No puede acreditarse WCAG AA | Medir pares reales y corregirlos; no declarar conformidad por apariencia |
| H10 | Bajo | Se muestran Firebase, CDN Edge, motor de rendimiento y canonicalizeCategory en flujos de producto | Información técnica compite con la tarea | Conservar diagnóstico en detalle avanzado; mensajes principales en lenguaje de tarea |
| H11 | Alto, por verificar | Supervisión muestra 20 casos y equipo atribuye 4 a un territorial; su sesión propia muestra 0. Asistente ve 1 aunque supervisión muestra más fichas con su nombre | Alcance del trabajo no se entiende solo por nombres | Reconciliar identificadores, datos legados y reglas del rol; explicar alcance sin “normalizar” durante auditoría |
| H12 | Medio | Resolución dice “Cerrado de forma definitiva”; expediente cerrado ofrece reapertura y el ciclo la explica | Expectativas contradictorias | Explicar cierre de la intervención y reapertura justificada conservando ambas acciones |
| H13 | Medio | En mapa filtrado por Cerrado: “Total 20”, “En mapa 2” y pie “20 casos (2 en mapa…)” | Base total y selección actual se mezclan | Mostrar “2 de 20 coinciden” y separar georreferencia de filtro/viewport |
| H14 | Medio | Demanda, al incluir revisión y filtrar Abiertos, muestra 18 en vista pero badge “Demanda analizada: 19…” permanece | Lectura estadística ambigua | Distinguir universo completo, base estricta y muestra actual, con actualización coherente |
| H15 | Medio | Modal de revisión +7 días lista un caso “Al día (6d)” junto a urgentes; botón Seleccionar todos indica 16 | Alcance de la selección no es obvio | Separar urgentes y otros; explicar qué selecciona la acción masiva |
| H16 | Alto | Regularización: 0 elementos role=dialog/aria-modal; al abrir, foco permanece en el botón de la página subyacente | Apertura poco perceptible con teclado/lector | Dialog nombrado, foco inicial interno, retorno de foco y comprobar ciclo de Tab |
| H17 | Bajo | WhatsApp permanece activo en ficha cuyo contacto se muestra como “—” | Disponibilidad de acción poco clara | Explicar falta de teléfono y activarlo cuando haya contacto compatible; conservar capacidad |
| H18 | Medio | Resumen, dos alertas, equipo y filtros anteceden a resultados; lista comienza cerca de y=1784 en 390 px | Mucho desplazamiento para la acción habitual | Resumen compacto, bandeja prioritaria y vistas Equipo/colas sin perder información |

**Jerarquía visual.** El CTA de registro destaca claramente. La supervisión mezcla resumen, gestión urgente, saneamiento y equipo antes de los resultados. La propuesta reserva una zona principal para buscar/abrir casos y mueve el detalle de equipo a su vista conservando un resumen accesible.

**Carga cognitiva.** Miller orienta a agrupar unidades significativas, no a imponer un máximo universal de siete controles. Hick sustenta mostrar las decisiones pertinentes a cada tarea: registro, seguimiento o revisión. La divulgación progresiva ya existe en filtros y categoría Otra; debe extenderse a información técnica, reasignación y resolución contextual.

**Fitts.** La acción de ingreso tiene 44 px de alto, mientras que la de cambiar identificación tiene aproximadamente 16 px y la visibilidad de PIN 18×18. Los targets se amplían sin agrandar todos los iconos ni separar las acciones del campo al que pertenecen.

**Navegación.** Hay retornos explícitos a casos, adecuados para orientar. No se comprobó equivalencia con Atrás del navegador. La pérdida de accesos en móvil y el estado heredado al cambiar de usuario son problemas observados. El expediente debe conservar filtros y posición al volver dentro de la misma cuenta, pero sin trasladarlos silenciosamente a otra.

**Formularios.** El envío vacío de registro produjo un resumen de tres errores y mensajes por campo: es un punto positivo. También hay RUT opcional, contacto en cuatro modalidades, Otra condicional y contador de descripción. Algunas asociaciones semánticas faltan y los valores institucionales por defecto requieren contexto. No se comprobó validación de un RUT mal formado, contacto real, límite completo de 3000 caracteres o guardado válido.

**Feedback.** El ingreso deshabilita la acción mientras muestra “Verificando acceso…”, evitando duplicados visibles. Mapas y bitácoras muestran mensajes de carga, y los estados vacíos distinguen falta de datos de ausencia de coincidencias. No se observaron errores de API, timeout, confirmaciones de guardado o éxito de exportación; no se atribuyen como hechos.

## 5. Problemas principales detectados

1. **Trabajo móvil bloqueado:** mapa prácticamente sin ancho y navegación desbordada (H01/H02).
2. **Contexto de usuario confuso:** filtros heredados y cifras por rol difíciles de reconciliar (H03/H11).
3. **Datos institucionales sensibles al valor por defecto:** fechas reales, asignación y constatación operativa (H04–H06).
4. **Accesibilidad de formularios/modales incompleta:** labels, nombres y foco inicial (H08/H16).
5. **Demasiados niveles de decisión simultáneos:** resumen, urgencia, revisión, equipo y listado en una página (H18).
6. **Interpretación de acciones y métricas:** acumulación de atajos, cierre/reapertura y contadores mezclados (H07/H12–H15).

No se diagnostica falta de IA: no encontrar esa capacidad no es por sí mismo un defecto del producto.

## 6. Flujo actual del usuario

**Territorial — ingreso y seguimiento:**

```text
Acceder → Mis Casos Territoriales → Nuevo caso
→ identidad + contacto + categoría + descripción/atajos
→ destinataria y observaciones → Guardar y Derivar
→ seguimiento en bandeja/expediente/notificaciones
```

El titular y la zona aparecen fijados por la sesión. Se comprobó la pantalla de ingreso, la validación vacía y los atajos; **no** se guardó una derivación. La sesión territorial auditada tenía cero casos propios, por lo que no se probó un expediente propio bajo ese rol.

**Asistente Social — atención y cierre:**

```text
Acceder → Casos a mi Cargo → abrir Pendiente
→ Iniciar Gestión [acción identificada, no ejecutada]
→ registrar gestión / respuesta / derivación
→ revisar historial → escribir solución → cerrar
→ reabrir con justificación cuando el estado/permiso lo permite
```

Se inspeccionaron las acciones del expediente Pendiente de la Asistente y un cerrado desde Coordinación. Las transiciones de escritura no se ejecutaron.

**Coordinación — supervisión:**

```text
Acceder → resumen y equipo → filtrar cola urgente/incompleta
├─ urgente → revisión operativa → selección/directiva/constatación/certificación
├─ incompleta → regularización de persona/titular/fechas
└─ expediente → observar/reasignar/devolver/reabrir según contexto
```

Mapa y Demanda son recorridos de consulta paralelos. Administración y Perfil son tareas ocasionales.

## 7. Arquitectura propuesta

Conservar cinco destinos comprensibles: **Casos**, **Nuevo caso** según rol, **Mapa**, **Demanda** y **Administración** según permiso. Notificaciones y Perfil permanecen como utilidades globales. En móvil, un menú enumera todos los destinos permitidos; no depende de ocultarlos.

Dentro de Casos:

- **Bandeja:** búsqueda, estados, calidad de ficha, orden y resultados. Vista principal.
- **Resumen:** cuatro indicadores compactos y accesos a urgente/revisión, siempre disponibles.
- **Equipo:** seis tarjetas con todos sus datos; vista secundaria para supervisión.
- **Filtros adicionales:** categoría, macrozona, territorio, fecha y destinataria. Chips activos visibles al cerrar el panel.
- **Exportar:** Excel y CSV agrupados en un menú con alcance claramente declarado.

Dentro del expediente: resumen persistente con folio, estado, titular y destinataria; áreas **Antecedentes**, **Gestión** e **Historial**. Las acciones de estado se muestran junto al estado actual. Reasignar, editar, copiar, imprimir y contactar siguen accesibles; no se mezclan con el envío de una gestión.

No se convierten Casos, Mapa, Demanda o Administración en pasos obligatorios. Esta separación responde a H18 y respeta la consulta exploratoria.

## 8. Wizard propuesto

### Registro — tres pasos, alternativa de formulario completo

| Paso | Título y explicación | Contenido existente | Opciones contextuales | Validación / navegación |
|---|---|---|---|---|
| R1 de 3 | Persona y contacto. Identifica a quién atender y cómo localizarle | Nombre, RUT opcional, cuatro modos y valor de contacto | Ayuda del formato seleccionado | Nombre/contacto requeridos; RUT si se introduce según reglas reales. Cancelar y Continuar |
| R2 de 3 | Solicitud. Describe lo planteado y su categoría | Categoría, descripción, seis atajos, contador 3000, observaciones opcionales | Detalle si Otra; explicación de inserción de atajos | Categoría/descripción y detalle contextual; Atrás y Continuar |
| R3 de 3 | Responsables y revisión. Confirma quién deriva y quién atenderá | Titular de Coordinación, contexto fijo del Territorial, destinataria y resumen de todos los campos | Cambiar cualquier bloque vuelve a su paso | Revalidar todo; Atrás y Guardar y Derivar Caso |

Mostrar “Paso 1 de 3” y avance real por pasos. La revisión incluye RUT/observaciones cuando existan, y nunca los elimina por ser opcionales. Los errores bloquean el avance del campo necesario; los opcionales vacíos no.

Mantener datos en el estado del formulario al ir Atrás/Continuar. Si se abandona con cambios, ofrecer volver al borrador o descartarlo explícitamente. No guardar en servidor antes del envío final. El modo “Formulario completo” permite a usuarios expertos operar todos los campos sin perder validaciones ni capacidades.

### Revisión operativa — tres pasos

| Paso | Decisión | Controles conservados |
|---|---|---|
| O1 de 3: Alcance | Qué casos se revisaron | Listado, folios, titular, antigüedad, checkbox individual, seleccionar todos y deseleccionar |
| O2 de 3: Directiva y constatación | Qué se instruyó y verificó realmente | Cuatro directivas, observaciones y aviso de registro inmutable |
| O3 de 3: Revisar y certificar | Confirmar contenido y destinatarios del asiento | Resumen de selección/observaciones, certificación y Ejecutar Revisión Operativa con conteo |

Atrás y Continuar en cada paso aplicable. No marcar certificación automáticamente. Conservar la plantilla existente como texto sugerido, diferenciándola de la constatación realizada. El botón final permanece deshabilitado mientras falten requisitos.

### Regularización — dos grupos progresivos

C1: datos pendientes, persona, contacto y titular/zona/macrozona. C2: carga histórica, origen y última gestión **real**, revisión y envío. Mostrar fecha de carga como referencia, sin reemplazar las dos fechas reales. Ambos grupos pueden estar en una pantalla amplia y convertirse en dos pasos en móvil.

El acceso y el cambio de PIN mantienen formularios breves de una sola pantalla.

## 9. Lógica condicional

```text
modo_identidad = manual → F03; listado → F01; F02 permite retornar
rol = Territorial → titular/zona de sesión como contexto fijo
rol = Coordinación → selector de titular, equipo, revisión y administración
rol = Asistente → tipos de actualización y resolución según permiso
categoria = Otra → detalle obligatorio
tipo_contacto elegido → placeholder y ayuda correspondientes
filtros activos → chips, contador filtrado y limpiar/restablecer
calidad = incompleta y permiso → regularizar y motivo
estado = Pendiente y asignación profesional → iniciar gestión
estado = En gestión y permiso → devolución con motivo
estado abierto y permiso → editar/registrar; resolución según rol
estado = Cerrado y permiso → reapertura; historial inmutable visible
atraso > umbral → alerta y acceso a gestión/revisión
selección territorial Demanda → detalle de ese grupo
panel mapa abierto desktop → reparto mapa/lista
panel mapa abierto móvil → superposición; mapa mantiene ancho
rol de alta = Territorial → supervisor, macrozona, zona y centro
```

Estas condiciones describen controles observados y la organización propuesta. No reemplazan autorización del servidor. Los permisos efectivos deben verificarse por identificador, no por nombre mostrado (H11).

**Niveles:** 1 visible para la decisión actual; 2 contextual tras selección/estado/rol; 3 avanzado en acordeón/drawer/menú. Los mensajes que explican una exclusión o bloquean un envío siguen visibles aunque sus detalles largos sean expandibles. La matriz especifica cada entrada.

## 10. Arquitectura de integración IA

**No existe un flujo de IA demostrado en esta inspección.** No se identificaron botones de analizar/generar, prompts, parámetros de modelo, respuestas automatizadas ni recomendaciones. “Mapa de calor” es una representación agregada; los atajos insertan textos predeterminados. El texto de homologación de categorías anuncia una normalización, pero no prueba uso de IA.

Por tanto, no se propone añadir una generación ni se inventa una API. El inventario de acciones IA observadas es **0**. Streaming y respuesta parcial de IA son “No aplicable / no observado”.

La arquitectura que sí puede especificarse a partir de las acciones actuales es **asíncrona**:

```text
Control observado
→ estado local del formulario
→ validación de datos
→ solicitud autorizada al servicio [contrato interno no inspeccionado]
→ espera visible y bloqueo de reenvío
→ respuesta de la operación
→ conciliación de resultados y actualización de interfaz
```

Para guardados/revisiones por lotes, un identificador de operación y deduplicación en el servidor son recomendaciones de implementación, no características verificadas. El bloqueo de ingreso ya fue observado. Un simple bloqueo de botón no demuestra idempotencia del backend.

Si existiera una herramienta de IA en un recorrido no observado, debe incorporarse al inventario y a la matriz antes de especificarla. Este informe no acredita su ausencia en código ni fuera del alcance revisado.

## 11. Estados del sistema

| Estado solicitado | Evidencia actual | Diseño recomendado para operaciones existentes |
|---|---|---|
| idle | Formulario preparado, bandeja y vistas cargadas | Acción disponible, datos conservados y contexto del rol |
| validating | Tres errores de registro vacío; selector vacío de acceso | Resumen enlazado a campos y mensajes asociados; conservar entradas |
| connecting | No separado del estado de verificación; aviso de servicios en registro | “Preparando el acceso…” / “Comprobando disponibilidad…” sin proveedor técnico |
| processing | “Verificando acceso…” deshabilita submit; mapas/bitácora cargan | Mensaje de tarea, indicador indeterminado, bloquear solo envío equivalente |
| streaming | No observado | No simular texto progresivo ni una respuesta IA |
| success | Acceso finaliza en panel; mapa y bitácora muestran datos | Confirmar tarea terminada; en guardado, folio y siguiente acción tras respuesta real |
| partial-success | No se ejecutó revisión por lotes para comprobarlo | Si ocurre: separar casos confirmados y pendientes; reintentar solo pendientes |
| error | Errores de formulario, no fallo de API provocado | Explicar problema y conservar formulario; separar validación de indisponibilidad |
| retry | No observado | Reintentar lectura; en escritura consultar resultado previo para evitar duplicado |
| timeout | No observado | “La operación está tardando más de lo esperado”; conservar datos y comprobar resultado antes de reenviar |

No mostrar porcentaje de un proceso cuyo progreso real se desconoce. Los pasos del wizard sí tienen progreso determinado. Mantener foco y anunciar cambios importantes con una región de estado adecuada. Un timeout de cliente no permite asumir que el servidor no guardó.

**Skeletons propuestos a partir de las cargas observadas:** tres filas con fecha/autor/texto para bitácora, tarjetas de intensidad para Demanda y panel de casos para mapa. Conservar tamaño del lienzo cartográfico y mostrar “Cargando mapa…” sobre él; no dibujar calles o datos ficticios. En acceso, el cambio de etiqueta del submit es suficiente.

```text
Historial y Bitácora
[fecha/autor ███████]  [texto ███████████████]
[fecha/autor ███████]  [texto █████████]
[fecha/autor ███████]  [texto █████████████]
```

Skeletons no deben ocultar errores de carga ni anunciar cada bloque decorativo al lector.

## 12. Diseño Soft UI

Conservar marca municipal y azul como identidad. La interfaz actual ya presenta superficies claras y tarjetas redondeadas; no se justifica rehacerla solo para cambiar su estética.

| Token propuesto | Valor | Uso y razón |
|---|---|---|
| Fondo | #F5F7FA | Continuidad con las superficies claras observadas |
| Superficie | #FFFFFF | Formularios y resultados con lectura clara |
| Superficie secundaria | #F0F3F7 | Grupos y estado de acciones secundarias |
| Texto principal | #28323C | Jerarquía de lectura |
| Texto secundario | #475467 | Descripciones legibles; validar pares reales |
| Texto tenue | #98A2B3 | Solo elementos decorativos/deshabilitados, no información esencial |
| Primario institucional propuesto | #2457D6 | Conservar familia azul; verificar estados y contraste |
| Primario suave | #EEF3FF | Selección reconocible también por borde/texto |
| Éxito suave | #EDF8F3 | Acompañar etiqueta Cerrado y símbolo |
| Advertencia suave | #FFF7E8 | Antecedentes por completar |
| Error suave | #FCEEEE | Errores concretos con mensaje |
| Borde | #E5E9F0 | Separación de bloques |
| Radio | Tarjeta 18 px; input/botón 12 px | Consistencia con tarjetas observadas |
| Espaciado | 4, 8, 12, 16, 24, 32, 48, 64 px | Separar decisiones y acercar label/campo |

Sombras moderadas: 0 4px 14px rgba(20,30,50,.05), 0 12px 30px rgba(20,30,50,.04). Bordes y contraste sostienen la estructura, sin neumorfismo extremo.

Un solo CTA principal por bloque de tarea. Las acciones de revisión/regularización permanecen explícitas, pero sus explicaciones largas se abren desde un resumen. Microinteracciones: cambio claro de selección, deshacer inserción de atajo, focus visible y feedback de envío. Respetar reducción de movimiento. La paleta se considera propuesta, no extracción literal de CSS del sitio.

## 13. Diseño de mapas y componentes territoriales

**Mapa individual:** conserva cuatro bases/modos, agrupación, centrado, búsqueda, filtros, marcadores, tooltips, zoom, atribuciones, conteos y ambos tabs de lista. Desktop usa lienzo flexible y panel lateral de aproximadamente 300–360 px, colapsable como ya existe. El panel muestra resultados y detalle; filtros principales se mantienen en una barra corta o drawer cuando falte espacio.

**Móvil:** el mapa ocupa el ancho útil. “Lista (n)” abre un sheet que puede expandirse o cerrarse, sin restar 320 px permanentemente al lienzo. Filtros y capas se abren sobre el mapa conservando selección. Un caso seleccionado en lista destaca su marcador y permite abrir expediente. No se añaden polígonos, dibujo GIS ni herramientas no encontradas.

**Demanda:** conservar representación por tarjetas de intensidad, que no es un mapa de domicilios. Presentarla como “Carga por territorial” con subtítulo que explique la cantidad representada; conservar el nombre actual como referencia si se cambia la etiqueta. La escala y los números deben permitir lectura sin depender del color. El detalle de territorial sigue visible en desktop y apilado/sheet en móvil.

**Calidad de localización:** un caso tenía referencia “Sector Zona…” y aun así se contabilizaba como georreferenciado. No se comprobó si su posición es exacta, centroide o aproximación. Distinguir precisión/origen cuando el dato exista, sin presentar una posición aproximada como domicilio exacto. La regularización anuncia ubicación válida pero no mostró un campo de dirección/coordenadas en el modal revisado; confirmar cómo se valida antes de prometer esa capacidad al usuario.

## 14. Responsive

Se comprobaron dimensiones efectivas mediante lecturas del viewport tras cada cambio. Las medidas corresponden a la bandeja de Coordinación sin filtros activos; el mapa móvil se midió separadamente.

| Viewport solicitado y confirmado | Ancho de documento | Navegación | Hallazgo |
|---|---|---|---|
| 1920×1080 | 1914 px | Todos los accesos desktop | Sin desborde horizontal en esta lectura |
| 1440×900 | 1434 px | Todos los accesos desktop | Sin desborde horizontal |
| 1366×768 | 1360 px | Todos los accesos desktop | Sin desborde horizontal |
| 1024×768 | 1080 px | Todos presentes | Desborde de 56 px |
| 768×1024 | 1080 px | Todos presentes | Desborde de 312 px |
| 390×844 | 573 px | Demanda/Usuarios ausentes | Desborde de 183 px; lista cerca de y=1784 |
| 430×932 | 573 px | Demanda/Usuarios ausentes | Desborde de 143 px; lista cerca de y=1704 |

Mapa en 390×844: lienzo 30,4×257,5 px con panel abierto; 350,4×257,5 px al ocultarlo. El desborde del encabezado persiste aunque se oculte el panel.

Propuesta: desktop con barras compactas y espacios flexibles; tablet con navegación en menú antes del punto de desborde; móvil con una columna, menú completo, acciones de 44 px y sheets para mapa/filtros. Tablas como Auditoría Claves deben desplazarse dentro de su contenedor conservando encabezados, sin expandir todo el documento.

Las coordenadas verticales cambian con longitud de textos y estado de filtros; no son métricas de rendimiento. No se probaron dispositivos físicos, teclado virtual, orientación horizontal ni zoom de accesibilidad.

Evidencia principal:

![Mapa móvil: el panel lateral consume el ancho del lienzo](C:/Users/crist/Documents/Codex/espacios-comunitario/docs/auditoria-territorial-evidencias/mapa-390.jpg)

## 15. Accesibilidad

Hallazgos comprobados: botón de visibilidad sin nombre, targets pequeños en acceso, labels no asociados en contacto/descripción y regularización, y modal de regularización sin semántica dialog/aria-modal ni traslado inicial de foco. El centro de notificaciones sí apareció como dialog nombrado: esa práctica puede extenderse a otros modales.

Requisitos de diseño/verificación:

- Labels persistentes asociados al control y ayuda/error mediante relaciones programáticas. Placeholders sirven de ejemplo, no sustituyen la etiqueta. Véase [W3C: labels e instrucciones](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html).
- Objetivo de producto: áreas de aproximadamente 44×44 px. **No** atribuir ese tamaño a todo WCAG AA: WCAG 2.2 AA define un mínimo de 24×24 px con excepciones/condiciones de espaciado. Véase [W3C: tamaño mínimo del target](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- Contraste mínimo de texto normal 4,5:1 y texto grande 3:1, medido en cada estado real. La lectura visual de colores no acredita cumplimiento. Véase [W3C: contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Foco visible, orden lógico de Tab, Enter para acciones semánticas, cierre por Escape cuando corresponda, contención de foco de modal y devolución al disparador.
- El layout debe conservar información y funciones al reflow. La excepción de mapas/tablas bidimensionales no justifica perder la navegación exterior. Véase [W3C: reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).
- Selección/urgencia expresadas con texto/símbolo además de color; nombres de marcador y equivalente en lista.
- Mensajes de espera, errores y éxito anunciados sin desplazar innecesariamente el foco.

La verificación de teclado fue limitada a foco de apertura y navegación entre controles del modal; no se certificó el ciclo completo de Tab, lector de pantalla, contraste integral ni cumplimiento WCAG AA.

## 16. Wireframes

Todos son propuestas sustentadas en controles existentes. Los signos “…” representan la continuación de entradas inventariadas, no su eliminación.

### Casos — entrada habitual

```text
┌─────────────────────────────────────────────────────────────────────┐
│ Casos Territoriales  Casos  Nuevo caso  Mapa  Demanda  Administración │
│                                      Avisos(n)  Rol / Perfil  Salir │
├─────────────────────────────────────────────────────────────────────┤
│ Casos [contexto del rol]                        [+ Registrar caso]  │
│ Total | Pendientes | En gestión | Cerrados                         │
│ [Urgentes 16: ver cola / revisión] [En revisión 1: ver / completar]   │
│ [Bandeja] [Equipo: seis tarjetas y todos sus datos]                  │
│ [Buscar por vecino, RUT, folio, territorial o profesional........]  │
│ [Estados] [Calidad] [Filtros +] [Orden ▾] [Lista/Cuadrícula]          │
│ Filtros activos [chip ×]  Limpiar             [Exportar Excel/CSV ▾] │
│ Mostrando n de total                                               │
│ Folio | Vecino | Categoría | Estado | Responsables | Zona | Fechas   │
│ Descripción             [Gestión] [Revisión] [Completar] [Mapa] [Ver]│
└─────────────────────────────────────────────────────────────────────┘
```

### Registro — R1

```text
┌──────────────────────────────────────────────┐
│ Nuevo caso                  Paso 1 de 3 ▰▱▱  │
│ Persona y contacto                           │
│ Nombre * [.................................] │
│ RUT opcional [.............................] │
│ Contacto * [Móvil] [Fijo] [Correo] [Otro]      │
│ Valor [....................................] │
│ Ayuda contextual / error asociado            │
│ [Cancelar]                    [Continuar →]  │
└──────────────────────────────────────────────┘
```

### Registro — R2

```text
┌──────────────────────────────────────────────┐
│ Solicitud                   Paso 2 de 3 ▰▰▱  │
│ Categoría * [............................ ▾] │
│ Si Otra: detalle * [.......................] │
│ [Atajos: los seis disponibles]               │
│ Aviso: agrega texto/cambia categoría [Deshacer]│
│ Descripción * [............................] │
│ [..........................................] │
│ n/3000                                       │
│ Observaciones opcionales [.................] │
│ [← Atrás]                     [Continuar →]  │
└──────────────────────────────────────────────┘
```

### Registro — R3

```text
┌──────────────────────────────────────────────┐
│ Responsables y revisión      Paso 3 de 3 ▰▰▰  │
│ Titular [selector Coordinación / fijo terreno]│
│ Zona y contexto institucional                │
│ Asistente destinataria * [............... ▾] │
│ Persona y contacto           [Editar R1]     │
│ Solicitud, categoría, detalle [Editar R2]     │
│ RUT y observaciones, si se ingresaron         │
│ [← Atrás]        [Guardar y Derivar Caso]     │
└──────────────────────────────────────────────┘
```

### Expediente

```text
┌─────────────────────────────────────────────────────────────┐
│ ← Casos   Folio · Categoría · Estado · Titular · Destinataria │
│ Vecino   Ingreso/autor    [Mapa] [WhatsApp] [Copiar] [Imprimir]│
│ Alerta/calidad contextual: motivo + acción                    │
│ [Antecedentes] [Gestión] [Historial (n)]                       │
│ Antecedentes: todos los términos actuales [Editar/Completar] │
│ Gestión: tipo según rol + texto + seis atajos [Registrar]    │
│ Estado: [Iniciar/Devolver/Resolver/Reabrir según contexto]    │
│ Más acciones: [Reasignar: destinataria + motivo + guardar]   │
│ Historial: fecha, autor, contenido e inmutabilidad            │
│ [Cómo funciona el ciclo: las cuatro etapas]                  │
└─────────────────────────────────────────────────────────────┘
```

### Regularización

```text
┌──────────────────────────────────────────────┐
│ Regularizar folio                    C1 / C2 │
│ Motivos pendientes                           │
│ C1 Persona/RUT/contacto/titular               │
│    Zona y macrozona derivadas                │
│ C2 Carga BD (consulta)                        │
│    Origen real [fecha] Última gestión [fecha] │
│    Revisión de coherencia y datos completos  │
│ [Cancelar] [Atrás/Continuar] [Regularizar]     │
└──────────────────────────────────────────────┘
```

### Revisión operativa

```text
┌─────────────────────────────────────────────────────────┐
│ Revisión operativa                          Paso n de 3  │
│ O1 Casos/antigüedad/titular [✓] [Todos urgentes] [Ninguno] │
│    Otros casos diferenciados; alcance explícito          │
│ O2 Directiva [cuatro opciones ▾]                         │
│    Constatación [texto editable, no hecho certificado]   │
│ O3 Resumen de folios, directiva y constatación            │
│    [ ] Certifico que la actuación se realizó             │
│ [Cancelar] [Atrás/Continuar] [Ejecutar revisión (n)]       │
└─────────────────────────────────────────────────────────┘
```

### Mapa — desktop y móvil

```text
Desktop
┌──────────────────────────────────────────────────────────────┐
│ ← Casos   Mapa       [Búsqueda] [Estado] [Titular] [Capas ▾]   │
│ n coinciden / total · en mapa · sin ubicación · estados       │
├───────────────────────────────────────┬──────────────────────┤
│ Lienzo flexible                       │ [En mapa] [Sin ubicar]│
│ [Zoom +/-] [Centrar] [Agrupar]         │ folio/vecino/estado  │
│ Marcadores individuales y grupos      │ dirección/titular    │
│ Atribuciones conservadas              │ [Abrir ficha]        │
│                                       │ [Ocultar lista]      │
└───────────────────────────────────────┴──────────────────────┘
Móvil
┌───────────────────────────────┐
│ ☰ Mapa   [Filtros] [Capas]     │
│ n/total · leyenda              │
│ MAPA A ANCHO COMPLETO          │
│ +/-  Centrar  Agrupar          │
│ [Lista (n)]                    │
│ Sheet superpuesto al abrir:   │
│ [En mapa] [Sin ubicación]      │
│ resultados + ficha + cerrar   │
└───────────────────────────────┘
```

### Demanda

```text
┌──────────────────────────────────────────────────────────┐
│ Demanda / Carga por territorial [Todos][Abiertos][Cerrados]│
│ Base: completas n · revisión r [Incluir/Excluir]           │
│ Muestra actual: m       [Explicación / Regularizar ficha]  │
├───────────────────────────────────┬──────────────────────┤
│ Seis tarjetas de intensidad       │ Territorial elegido  │
│ Número + zona + estados           │ zona y conteos       │
│ Escala Baja–Alta                  │ folios + categoría   │
│                                   │ [Abrir expediente]   │
└───────────────────────────────────┴──────────────────────┘
```

### Administración, notificaciones y perfil

```text
Administración
[Usuarios] [Categorías] [Auditoría Claves]
Usuarios: directorio/búsqueda → alta [nombre/rol]
          si Territorial: supervisor/macrozona/zona/centro
          macrozona editable [guardar/cancelar]; Reset PIN
          mantenimiento [Normalizar legados] [Importar anteriores]
Categorías: nombre + agregar; catálogo de doce; detalle de homologación
Auditoría: fecha/hora | acción | objetivo | autor | motivo; vacío explícito

Notificaciones [Cerrar]
contador [Todas] [No leídas] [Marcar leídas]
avisos completos → expediente
Preferencias [Sonido] [Habilitar Popups] [Probar Popup]
Detalle de sincronización expandible

Perfil
identidad/rol/territorio
clave actual | nueva 4–12 dígitos | repetir
[Volver] [Guardar nueva clave]
```

## 17. Matriz de trazabilidad funcional

Solo se usan los estados **Conservado, Reubicado, Agrupado, Condicional y Avanzado**. Los Hxx remiten a hallazgos de la sección 4. “Sin defecto específico confirmado” no inventa un problema: indica que el control se mantiene y participa de la reorganización de su módulo.


### Acceso

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| F01 | Selector de usuario (ocho cuentas) | Pantalla pública | Sin defecto específico confirmado; reorganización del módulo | Acceso | Único | Nivel 1: principal | Conservado |
| F02 | Alternar listado/manual y regresar | Pantalla pública | H08: acción de solo 16 px de alto | Acceso | Único | Nivel 1: principal | Conservado |
| F03 | Nombre manual | Pantalla pública | Sin defecto específico confirmado; reorganización del módulo | Acceso | Único | Nivel 2: contextual | Condicional |
| F04 | PIN | Pantalla pública | Sin defecto específico confirmado; reorganización del módulo | Acceso | Único | Nivel 1: principal | Conservado |
| F05 | Visibilidad de PIN | Pantalla pública | H08: botón del PIN sin nombre accesible y área 18×18 px | Acceso | Único | Nivel 1: principal | Conservado |
| F06 | Ingresar al sistema | Pantalla pública | Sin defecto específico confirmado; reorganización del módulo | Acceso | Único | Nivel 1: principal | Conservado |
| F07 | Política de Clave Segura | Pantalla pública | Sin defecto específico confirmado; reorganización del módulo | Acceso | Único | Nivel 2: contextual | Condicional |

### Navegación global

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| N01 | Marca Casos Territoriales | Encabezado | Sin defecto específico confirmado; reorganización del módulo | Navegación y menú responsive | Directo | Nivel 1: principal | Reubicado |
| N02 | Nuevo Caso / registrar nuevo caso | Encabezado | Sin defecto específico confirmado; reorganización del módulo | Navegación y menú responsive | Directo | Nivel 1: principal | Reubicado |
| N03 | Casos | Encabezado | Sin defecto específico confirmado; reorganización del módulo | Navegación y menú responsive | Directo | Nivel 1: principal | Reubicado |
| N04 | Mapa | Encabezado | Sin defecto específico confirmado; reorganización del módulo | Navegación y menú responsive | Directo | Nivel 1: principal | Reubicado |
| N05 | Demanda (con contador en supervisión) | Encabezado | H01: desaparece en móvil | Menú y acceso directo: Demanda | Directo | Nivel 1: principal | Reubicado |
| N06 | Notificaciones y contador sin leer | Encabezado | Sin defecto específico confirmado; reorganización del módulo | Navegación y menú responsive | Directo | Nivel 1: principal | Reubicado |
| N07 | Usuarios | Encabezado | H01: desaparece en móvil | Menú: Administración, según rol | Directo | Nivel 3: avanzado | Reubicado |
| N08 | Mi perfil | Encabezado | Sin defecto específico confirmado; reorganización del módulo | Navegación y menú responsive | Directo | Nivel 1: principal | Reubicado |
| N09 | Cerrar sesión | Encabezado | Sin defecto específico confirmado; reorganización del módulo | Navegación y menú responsive | Directo | Nivel 1: principal | Reubicado |
| N10 | Identidad, rol, municipio y contexto | Encabezado | H01: encabezado produce desbordamiento | Navegación y menú responsive | Directo | Nivel 1: principal | Reubicado |

### Panel por rol

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| D01 | Registrar caso de equipo / Nuevo caso | Inicio de Casos | Sin defecto específico confirmado; reorganización del módulo | Casos: resumen y bandeja | Directo | Nivel 1: principal | Agrupado |
| D02 | Total ingresados y completas/en revisión | Inicio de Casos | H11: alcance por rol/identificadores históricos por reconciliar | Casos: resumen y bandeja | Directo | Nivel 1: principal | Agrupado |
| D03 | Pendientes | Inicio de Casos | Sin defecto específico confirmado; reorganización del módulo | Casos: resumen y bandeja | Directo | Nivel 1: principal | Agrupado |
| D04 | En gestión | Inicio de Casos | Sin defecto específico confirmado; reorganización del módulo | Casos: resumen y bandeja | Directo | Nivel 1: principal | Agrupado |
| D05 | Cerrados | Inicio de Casos | Sin defecto específico confirmado; reorganización del módulo | Casos: resumen y bandeja | Directo | Nivel 1: principal | Agrupado |
| D06 | Alerta de urgencia + explicación de 7 días | Inicio de Casos | H18: alerta extensa antes de bandeja | Casos: resumen y bandeja | Directo | Nivel 2: contextual | Condicional |
| D07 | Ejecutar Revisión Operativa de cartera | Inicio de Casos | Sin defecto específico confirmado; reorganización del módulo | Casos: resumen y bandeja | Directo | Nivel 2: contextual | Condicional |
| D08 | Ver cola urgente / Mostrando urgentes | Inicio de Casos | Sin defecto específico confirmado; reorganización del módulo | Casos: resumen y bandeja | Directo | Nivel 2: contextual | Condicional |
| D09 | Aviso de fichas incompletas y segregación | Inicio de Casos | H18: explicación extensa antes de bandeja | Casos: resumen y bandeja | Directo | Nivel 2: contextual | Condicional |
| D10 | Completar y Validar Antecedentes | Inicio de Casos | Sin defecto específico confirmado; reorganización del módulo | Casos: resumen y bandeja | Directo | Nivel 2: contextual | Condicional |
| D11 | Ver cola de revisión / Mostrando cola | Inicio de Casos | Sin defecto específico confirmado; reorganización del módulo | Casos: resumen y bandeja | Directo | Nivel 2: contextual | Condicional |
| D12 | Equipo territorial asignado (seis tarjetas) | Inicio de Casos | H11: alcance por rol/identificadores históricos por reconciliar | Casos: resumen y bandeja | Directo | Nivel 1: principal | Agrupado |

### Bandeja de casos

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| L01 | Buscar casos por vecino/RUT/folio/territorial/profesional | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L02 | Filtros avanzados | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L03 | Ordenar casos (cuatro criterios) | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L04 | Vista de lista | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L05 | Vista de cuadrícula | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L06 | Ver casos en el mapa | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L07 | Excel (.xlsx) | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L08 | CSV | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L09 | Todos | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L10 | Pendiente | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L11 | En gestión | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L12 | Cerrado | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L13 | Incompletos | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L14 | Solo completas / modo todos | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L15 | Requieren atención | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L16 | Categoría (catálogo de doce) | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L17 | Macrozona (seis) | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L18 | Territorio/Zona (seis) | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad; macrozona no acota opciones de territorio | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L19 | Ingresados desde | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L20 | Asistente Social | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L21 | Filtros activos y quitar individual | Panel, bajo resumen/equipo | H03: filtros sobreviven al cambio de usuario; H18: densidad | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L22 | Limpiar todos los filtros | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L23 | Número mostrado y total operativo | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L24 | Contenido de fila/tarjeta (folio, vecino, RUT enmascarado, categoría, estado, responsables, zona, fechas y descripción) | Panel, bajo resumen/equipo | H11: alcance por rol/identificadores históricos por reconciliar | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L25 | Ver expediente / seleccionar fila | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 1: principal | Agrupado |
| L26 | Mapa del caso | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L27 | Completar ficha de tarjeta | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L28 | Registrar Gestión de tarjeta | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L29 | Revisión Operativa de tarjeta | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |
| L30 | Vacío y Restablecer filtros | Panel, bajo resumen/equipo | Sin defecto específico confirmado; reorganización del módulo | Casos: búsqueda, filtros y resultados | Directo | Nivel 2: contextual | Condicional |

### Registro de caso

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| R01 | Contexto titular/zona y rol del formulario | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | Registro: cabecera, navegación y validación | R1–R3: transversal | Nivel 1: principal | Reubicado |
| R02 | Territorial Titular a cargo | Nuevo caso | H06: titular precargado sin elección explícita | R3: Responsables y revisión | R3: Responsables y revisión | Nivel 2: contextual | Condicional |
| R03 | Nombre completo del vecino | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R1: Persona y contacto | R1: Persona y contacto | Nivel 1: principal | Reubicado |
| R04 | RUT opcional | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R1: Persona y contacto | R1: Persona y contacto | Nivel 1: principal | Reubicado |
| R05 | Móvil (+56 9) | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R1: Persona y contacto | R1: Persona y contacto | Nivel 1: principal | Reubicado |
| R06 | Fijo (+56 2) | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R1: Persona y contacto | R1: Persona y contacto | Nivel 1: principal | Reubicado |
| R07 | Correo | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R1: Persona y contacto | R1: Persona y contacto | Nivel 1: principal | Reubicado |
| R08 | Otro medio | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R1: Persona y contacto | R1: Persona y contacto | Nivel 1: principal | Reubicado |
| R09 | Teléfono o medio de contacto y ayuda de formatos | Nuevo caso | H08: sin label asociado; depende de placeholder | R1: Persona y contacto | R1: Persona y contacto | Nivel 1: principal | Reubicado |
| R10 | Categoría de derivación (doce) | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R11 | Derivar a Asistente Social | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R3: Responsables y revisión | R3: Responsables y revisión | Nivel 1: principal | Reubicado |
| R12 | Detalle de la categoría | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R2: Solicitud | R2: Solicitud | Nivel 2: contextual | Condicional |
| R13 | Alimentos / Mercadería | Nuevo caso | H07: atajo agrega texto y reemplaza categoría sin explicar alcance | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R14 | Ficha RSH / Hogar | Nuevo caso | H07: atajo agrega texto y reemplaza categoría sin explicar alcance | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R15 | Salud / Medicamentos | Nuevo caso | H07: atajo agrega texto y reemplaza categoría sin explicar alcance | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R16 | Adulto Mayor | Nuevo caso | H07: atajo agrega texto y reemplaza categoría sin explicar alcance | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R17 | Subsidio Cuentas | Nuevo caso | H07: atajo agrega texto y reemplaza categoría sin explicar alcance | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R18 | Vivienda / Cuadrilla | Nuevo caso | H07: atajo agrega texto y reemplaza categoría sin explicar alcance | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R19 | Descripción detallada de necesidad | Nuevo caso | H08: sin label asociado | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R20 | Contador 0/3000 caracteres | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R21 | Observaciones iniciales opcionales | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R2: Solicitud | R2: Solicitud | Nivel 1: principal | Reubicado |
| R22 | Volver a casos | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | Registro: cabecera, navegación y validación | R1–R3: transversal | Nivel 1: principal | Reubicado |
| R23 | Cancelar | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | Registro: cabecera, navegación y validación | R1–R3: transversal | Nivel 1: principal | Reubicado |
| R24 | Guardar y Derivar Caso | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | R3: Responsables y revisión | R3: Responsables y revisión | Nivel 1: principal | Reubicado |
| R25 | Resumen de errores con enlaces a campos | Nuevo caso | Sin defecto específico confirmado; reorganización del módulo | Registro: cabecera, navegación y validación | R1–R3: transversal | Nivel 2: contextual | Condicional |
| R26 | Disponibilidad de servicio institucional | Nuevo caso | H10: mensaje de disponibilidad nombra Firebase | Registro: cabecera, navegación y validación | R1–R3: transversal | Nivel 2: contextual | Condicional |

### Expediente

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| E01 | Identidad del expediente, categoría, ingreso y autor | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E02 | Estado y mensaje de atención | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E03 | Iniciar Gestión del Caso | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E04 | Devolver a Pendiente | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E05 | Alerta de escalamiento, nivel, fecha y responsables | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E06 | Registrar Gestión en Bitácora (atajo superior) | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E07 | WhatsApp | Detalle del caso | H17: activo en ficha sin contacto; efecto no probado | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E08 | Ver en Mapa | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E09 | Copiar Ficha | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E10 | Imprimir | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E11 | Antecedentes: vecino/RUT/contacto/categoría/descripción/zona/profesional | Detalle del caso | H11: alcance por rol/identificadores históricos por reconciliar | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E12 | Editar Antecedentes | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E13 | Aviso de ficha incompleta y motivo | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E14 | Completar / Corregir Ficha | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E15 | Nueva Asistente Social | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E16 | Motivo de reasignación | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E17 | Guardar cambio de profesional | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E18 | Tipo de actualización (gestión/respuesta/derivación) | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E19 | Observación o gestión profesional | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E20 | Atajo contacto telefónico realizado | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E21 | Atajo visita a domicilio efectuada | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E22 | Atajo ficha social recibida | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E23 | Atajo derivación a unidad municipal | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E24 | Atajo espera de antecedentes | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E25 | Atajo sin moradores | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E26 | Registrar en Bitácora | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E27 | Resolver y Finalizar: explicación | Detalle del caso | H12: cierre llamado definitivo pese a reapertura disponible | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E28 | Plantilla requerimiento resuelto | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E29 | Plantilla canasta entregada | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E30 | Plantilla subsidio tramitado | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E31 | Plantilla atención técnica ejecutada | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E32 | Resultado o solución entregada | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E33 | Marcar Caso como Resuelto y Cerrado | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E34 | Reabrir Expediente a En gestión | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 2: contextual | Condicional |
| E35 | Historial y bitácora con conteo e inmutabilidad | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E36 | Ciclo de vida y transiciones | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |
| E37 | Volver a casos | Detalle del caso | Sin defecto específico confirmado; reorganización del módulo | Expediente: resumen, gestión, antecedentes, historial | Directo | Nivel 1: principal | Agrupado |

### Edición básica

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| B01 | Identificador inmutable y explicación | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B02 | Nombre vecino/solicitante | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B03 | RUT | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B04 | Teléfono/contacto | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B05 | Categoría (doce) | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B06 | Subcategoría/detalle | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B07 | Descripción | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B08 | Territorio/Zona | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B09 | Centro Comunitario/Referencia | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B10 | Territorial Titular Responsable | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 2: contextual | Condicional |
| B11 | Aviso de integridad, fecha/hora/autor | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B12 | Asignación precargada y preservación | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 2: contextual | Condicional |
| B13 | Cancelar | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B14 | Guardar Cambios | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |
| B15 | Cerrar ✕ | Modal Editar Antecedentes Básicos | Sin defecto específico confirmado; reorganización del módulo | Expediente: editar antecedentes | Modal | Nivel 1: principal | Agrupado |

### Regularización

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| C01 | Expediente, problemas y explicación de calidad | Modal Completar y Validar Ficha | Sin defecto específico confirmado; reorganización del módulo | Regularización: C1: Antecedentes pendientes | C1: Antecedentes pendientes | Nivel 1: principal | Reubicado |
| C02 | Nombre completo | Modal Completar y Validar Ficha | H08/H16: labels sin asociación y foco inicial fuera del modal | Regularización: C1: Antecedentes pendientes | C1: Antecedentes pendientes | Nivel 1: principal | Reubicado |
| C03 | RUT | Modal Completar y Validar Ficha | H08/H16: labels sin asociación y foco inicial fuera del modal | Regularización: C1: Antecedentes pendientes | C1: Antecedentes pendientes | Nivel 1: principal | Reubicado |
| C04 | Teléfono/contacto | Modal Completar y Validar Ficha | H08/H16: labels sin asociación y foco inicial fuera del modal | Regularización: C1: Antecedentes pendientes | C1: Antecedentes pendientes | Nivel 1: principal | Reubicado |
| C05 | Territorial a cargo | Modal Completar y Validar Ficha | H06: titular sin selección pese a ficha asignada; H08/H16: labels sin asociación y foco inicial fuera del modal | Regularización: C1: Antecedentes pendientes | C1: Antecedentes pendientes | Nivel 1: principal | Reubicado |
| C06 | Zona/Territorio institucional | Modal Completar y Validar Ficha | H08/H16: labels sin asociación y foco inicial fuera del modal | Regularización: C1: Antecedentes pendientes | C1: Antecedentes pendientes | Nivel 2: contextual | Condicional |
| C07 | Macrozona asignada | Modal Completar y Validar Ficha | H08/H16: labels sin asociación y foco inicial fuera del modal | Regularización: C1: Antecedentes pendientes | C1: Antecedentes pendientes | Nivel 2: contextual | Condicional |
| C08 | Fecha de origen/detección | Modal Completar y Validar Ficha | H05: fecha actual precargada distinta del ingreso y de fecha local; H08/H16: labels sin asociación y foco inicial fuera del modal | Regularización: C2: Cronología y revisión | C2: Cronología y revisión | Nivel 1: principal | Reubicado |
| C09 | Fecha de última gestión real | Modal Completar y Validar Ficha | H05: última gestión real precargada con fecha actual; H08/H16: labels sin asociación y foco inicial fuera del modal | Regularización: C2: Cronología y revisión | C2: Cronología y revisión | Nivel 1: principal | Reubicado |
| C10 | Fecha de carga en BD | Modal Completar y Validar Ficha | Sin defecto específico confirmado; reorganización del módulo | Regularización: C2: Cronología y revisión | C2: Cronología y revisión | Nivel 1: principal | Reubicado |
| C11 | Cancelar | Modal Completar y Validar Ficha | Sin defecto específico confirmado; reorganización del módulo | Regularización: C1: Antecedentes pendientes | C1: Antecedentes pendientes | Nivel 1: principal | Reubicado |
| C12 | Completar y Regularizar Ficha | Modal Completar y Validar Ficha | Sin defecto específico confirmado; reorganización del módulo | Regularización: C2: Cronología y revisión | C2: Cronología y revisión | Nivel 1: principal | Reubicado |
| C13 | Cerrar iconográfico | Modal Completar y Validar Ficha | H08/H16: cierre sin nombre y modal sin semántica | Regularización: C1: Antecedentes pendientes | C1: Antecedentes pendientes | Nivel 1: principal | Reubicado |

### Revisión operativa

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| O01 | Casos seleccionados, folio, titular y antigüedad | Modal Revisión Operativa de Cartera | H15: listado incluye caso al día en revisión +7d | Revisión operativa: O1: Alcance | O1: Alcance | Nivel 1: principal | Reubicado |
| O02 | Seleccionar todos (16) | Modal Revisión Operativa de Cartera | Sin defecto específico confirmado; reorganización del módulo | Revisión operativa: O1: Alcance | O1: Alcance | Nivel 1: principal | Reubicado |
| O03 | Deseleccionar | Modal Revisión Operativa de Cartera | Sin defecto específico confirmado; reorganización del módulo | Revisión operativa: O1: Alcance | O1: Alcance | Nivel 1: principal | Reubicado |
| O04 | Directiva/Resolución (cuatro) | Modal Revisión Operativa de Cartera | Sin defecto específico confirmado; reorganización del módulo | Revisión operativa: O2: Directiva y constatación | O2: Directiva y constatación | Nivel 1: principal | Reubicado |
| O05 | Observaciones y constatación | Modal Revisión Operativa de Cartera | H04: texto factual de diligencia efectiva precargado | Revisión operativa: O2: Directiva y constatación | O2: Directiva y constatación | Nivel 1: principal | Reubicado |
| O06 | Certificación de probidad administrativa | Modal Revisión Operativa de Cartera | Sin defecto específico confirmado; reorganización del módulo | Revisión operativa: O3: Revisar y certificar | O3: Revisar y certificar | Nivel 1: principal | Reubicado |
| O07 | Cancelar | Modal Revisión Operativa de Cartera | Sin defecto específico confirmado; reorganización del módulo | Revisión operativa: O1–O3: transversal | O1–O3: transversal | Nivel 1: principal | Reubicado |
| O08 | Ejecutar Revisión Operativa con número | Modal Revisión Operativa de Cartera | Sin defecto específico confirmado; reorganización del módulo | Revisión operativa: O3: Revisar y certificar | O3: Revisar y certificar | Nivel 1: principal | Reubicado |
| O09 | Cerrar iconográfico | Modal Revisión Operativa de Cartera | H08: cierre sin nombre accesible | Revisión operativa: O1–O3: transversal | O1–O3: transversal | Nivel 1: principal | Reubicado |
| O10 | Directiva institucional y explicación de registro inmutable | Modal Revisión Operativa de Cartera | Sin defecto específico confirmado; reorganización del módulo | Revisión operativa: O1–O3: transversal | O1–O3: transversal | Nivel 1: principal | Reubicado |

### Mapa georreferenciado

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| M01 | Volver a lista / Volver | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M02 | Título, georreferenciados y carga optimizada | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M03 | Rápido (CDN) | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 3: avanzado | Agrupado |
| M04 | Estándar | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 3: avanzado | Agrupado |
| M05 | OSM Contraste / Contraste | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M06 | Satélite | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M07 | Agrupar Sí/No | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M08 | Centrar | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M09 | Buscar vecino/caso/dirección | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M10 | Estado del caso | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M11 | Territorial responsable | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M12 | Total, en mapa, sin ubicación y estados | Mapa | H13: total base 20 mezclado con 2 filtrados | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M13 | Marcador agrupado con número | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 2: contextual | Condicional |
| M14 | Marcador individual y tooltip | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 2: contextual | Condicional |
| M15 | Zoom in | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M16 | Zoom out | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M17 | Atribuciones Leaflet, Esri, OSM y ODbL | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M18 | Ocultar/Mostrar lista lateral | Mapa | H02: con panel abierto el mapa queda de 30.4 px en móvil | Mapa: alternar lienzo y lista sin reducir ancho móvil | Directo | Nivel 1: principal | Conservado |
| M19 | En Mapa con contador | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M20 | Sin Ubicación con contador | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 2: contextual | Condicional |
| M21 | Lista lateral: folio, estado, vecino, dirección/referencia y titular | Mapa | H02: panel fijo de 320 px en 390 px | Mapa: panel de escritorio / sheet superpuesto móvil | Directo | Nivel 1: principal | Agrupado |
| M22 | Abrir ficha de lista lateral | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 1: principal | Agrupado |
| M23 | Información de motor, elementos en vista y CDN | Mapa | H10: diagnóstico técnico siempre visible | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 3: detalle técnico expandible | Avanzado |
| M24 | Cargando mapa y verificación de capas | Mapa | Sin defecto específico confirmado; reorganización del módulo | Mapa: lienzo, barra contextual y panel adaptable | Directo | Nivel 2: contextual | Condicional |

### Demanda agregada

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| T01 | Título, propósito agregado y privacidad territorial | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 1: principal | Agrupado |
| T02 | Todos | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 1: principal | Agrupado |
| T03 | Abiertos | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 1: principal | Agrupado |
| T04 | Cerrados | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 1: principal | Agrupado |
| T05 | Reconciliación panel/demanda y conteos | Demanda | H14: badge mantiene 19 al incluir ficha y filtrar 18 | Demanda: filtros, carga agregada y detalle | Directo | Nivel 1: principal | Agrupado |
| T06 | Incluir/Excluir en revisión | Demanda | H14: inclusión no se refleja en todos los textos del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 3: avanzado | Agrupado |
| T07 | Regularizar ficha indicada | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 2: contextual | Condicional |
| T08 | Escala Baja–Alta y contador de vista | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 1: principal | Agrupado |
| T09 | Territorial (seis tarjetas de intensidad) | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 1: principal | Agrupado |
| T10 | Detalle territorial, zona y estados | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 2: contextual | Condicional |
| T11 | Folios/categoría/estado en detalle territorial | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 2: contextual | Condicional |
| T12 | Cargando mapa territorial | Demanda | Sin defecto específico confirmado; reorganización del módulo | Demanda: filtros, carga agregada y detalle | Directo | Nivel 2: contextual | Condicional |

### Administración municipal

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| A01 | Volver a casos | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 1: principal | Agrupado |
| A02 | Usuarios (8) | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A03 | Categorías (12) | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A04 | Auditoría Claves (0) | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A05 | Nombre y Apellido de usuario | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A06 | Rol Institucional (tres) | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A07 | Supervisor a cargo | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 2: contextual | Condicional |
| A08 | Macrozona de fiscalización/trabajo (seis) | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 2: contextual | Condicional |
| A09 | Territorio/Zona de usuario | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 2: contextual | Condicional |
| A10 | Centro de usuario | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 2: contextual | Condicional |
| A11 | Crear usuario con clave inicial | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A12 | Directorio de usuarios con rol/zona/macrozona | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A13 | Buscar funcionario por nombre o rol | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A14 | Reset PIN | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A15 | Cambiar macrozona | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 2: contextual | Condicional |
| A16 | Nueva macrozona / Sin Macrozona | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 2: contextual | Condicional |
| A17 | Guardar macrozona | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 2: contextual | Condicional |
| A18 | Cancelar macrozona | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 2: contextual | Condicional |
| A19 | Normalizar casos legados | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A20 | Importar anteriores | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A21 | Nombre de nueva categoría | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A22 | Agregar categoría de derivación | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A23 | Catálogo unificado (doce) y explicación de uso compartido | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A24 | Tratamiento/unificación de valores históricos | Usuarios / Administración | H10: término técnico canonicalizeCategory en interfaz | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: detalle técnico expandible | Avanzado |
| A25 | Tabla auditoría: fecha, acción, objetivo, autor, motivo | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 3: avanzado | Agrupado |
| A26 | No hay registros de auditoría | Usuarios / Administración | Sin defecto específico confirmado; reorganización del módulo | Administración: Usuarios, Categorías, Auditoría, mantenimiento | Directo | Nivel 2: contextual | Condicional |

### Notificaciones

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| P01 | Título y conteo sin leer | Dialog Centro de notificaciones | Sin defecto específico confirmado; reorganización del módulo | Centro de notificaciones | Directo | Nivel 1: principal | Agrupado |
| P02 | Marcar leídas | Dialog Centro de notificaciones | Sin defecto específico confirmado; reorganización del módulo | Centro de notificaciones | Directo | Nivel 1: principal | Agrupado |
| P03 | Cerrar panel | Dialog Centro de notificaciones | Sin defecto específico confirmado; reorganización del módulo | Centro de notificaciones | Directo | Nivel 1: principal | Agrupado |
| P04 | Sonido ON | Dialog Centro de notificaciones | Sin defecto específico confirmado; reorganización del módulo | Centro de notificaciones | Directo | Nivel 3: avanzado | Agrupado |
| P05 | Habilitar Popups | Dialog Centro de notificaciones | Sin defecto específico confirmado; reorganización del módulo | Centro de notificaciones | Directo | Nivel 3: avanzado | Agrupado |
| P06 | Probar Popup | Dialog Centro de notificaciones | Sin defecto específico confirmado; reorganización del módulo | Centro de notificaciones | Directo | Nivel 1: principal | Agrupado |
| P07 | Todas con contador | Dialog Centro de notificaciones | Sin defecto específico confirmado; reorganización del módulo | Centro de notificaciones | Directo | Nivel 1: principal | Agrupado |
| P08 | No leídas con contador | Dialog Centro de notificaciones | Sin defecto específico confirmado; reorganización del módulo | Centro de notificaciones | Directo | Nivel 1: principal | Agrupado |
| P09 | Tarjeta de aviso: folio, fecha, vecino, categoría, responsables y Ver expediente | Dialog Centro de notificaciones | Sin defecto específico confirmado; reorganización del módulo | Centro de notificaciones | Directo | Nivel 1: principal | Agrupado |
| P10 | Sincronización en vivo Firebase Firestore | Dialog Centro de notificaciones | H10: proveedor técnico en texto visible | Centro de notificaciones | Directo | Nivel 3: detalle técnico expandible | Avanzado |

### Perfil

| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| U01 | Identidad, rol y territorio | Mi perfil | Sin defecto específico confirmado; reorganización del módulo | Perfil y seguridad | Directo | Nivel 1: principal | Conservado |
| U02 | Clave actual | Mi perfil | Sin defecto específico confirmado; reorganización del módulo | Perfil y seguridad | Directo | Nivel 3: avanzado | Conservado |
| U03 | Nueva clave de 4 a 12 dígitos | Mi perfil | Sin defecto específico confirmado; reorganización del módulo | Perfil y seguridad | Directo | Nivel 3: avanzado | Conservado |
| U04 | Repetir nueva clave | Mi perfil | Sin defecto específico confirmado; reorganización del módulo | Perfil y seguridad | Directo | Nivel 3: avanzado | Conservado |
| U05 | Guardar nueva clave | Mi perfil | Sin defecto específico confirmado; reorganización del módulo | Perfil y seguridad | Directo | Nivel 3: avanzado | Conservado |
| U06 | Volver a casos | Mi perfil | Sin defecto específico confirmado; reorganización del módulo | Perfil y seguridad | Directo | Nivel 1: principal | Conservado |


**Comprobación final:** entradas funcionales encontradas = **238**; entradas conservadas/reubicadas/agrupadas/condicionales/avanzadas = **238**; entradas eliminadas = **0**. IDs del inventario y matriz coinciden, sin faltantes ni duplicados dentro de cada tabla. Cada instancia repetida conserva datos y acciones; todos los catálogos permanecen disponibles.

Esta comprobación cubre lo encontrado. Los flujos posteriores de importación/normalización, cambio de credenciales, confirmaciones de transiciones y respuestas de escritura no se ejecutaron. No se acredita un inventario de controles que pudieran aparecer únicamente después de esas acciones. Una implementación deberá comprobar paridad con esos recorridos en un entorno desechable antes de declarar cobertura global del 100%.

## 18. Prioridades de implementación

### Prioridad 1 — Crítica

1. **H01/H02: recuperar la operación móvil.** Menú completo, sin desborde exterior, y lista de mapa superpuesta. Aceptación: todos los destinos del rol accesibles en los siete tamaños; mapa utilizable sin cerrarlo involuntariamente; ningún panel lateral resta casi todo el lienzo.
2. **H03: aislar estado de consulta por identidad/rol.** Aceptación: cambiar de usuario no hereda restricciones incompatibles; dentro de la misma cuenta, regreso al listado conserva contexto.
3. **H04–H06/H11: validar integridad de defaults y alcance.** Revisar asignación, fechas, constatación y correspondencia entre panel/equipo/bandejas. Aceptación: no confundir datos precargados con hechos nuevos; los conjuntos del rol pueden explicarse y reconciliarse. La causa de H11 requiere diagnóstico antes de modificar datos.

### Prioridad 2 — Importante

4. **H08/H16: semántica y foco.** Labels, nombres de cierre/PIN, dialog, foco y targets. Validar teclado y lector con casos representativos.
5. **H18: bandeja primero.** Compactar resumen y alertas; Equipo como vista disponible. Conservar todos los campos de filas/tarjetas.
6. **H07: atajos explícitos.** Explicar agregación/cambio de categoría, deshacer y revisión antes de envío.
7. **Wizard de registro y revisión.** Implementar estados locales y validación por paso; expertos conservan formulario completo. Atrás nunca borra datos.
8. **H12–H15: estados y métricas claras.** Separar bases, filtros, revisión y alcance por lotes; aclarar cierre/reapertura.
9. **Operaciones asíncronas.** Verificar deduplicación, errores, timeout y resultados parciales donde corresponda, sin afirmar que ya existen.

### Prioridad 3 — Refinamiento

10. Unificar espaciado, tipografía y tokens Soft UI; conservar azul/marca. Medir contraste antes de aprobación visual.
11. Reubicar detalle técnico en opciones avanzadas manteniendo acceso (H10).
12. Añadir skeletons ajustados a bitácora, demanda y panel de mapa; respetar reducción de movimiento.
13. Revisar disponibilidad de contacto externo y precisión de georreferencia; conservar herramientas y atribuciones.

**Verificación para implementar:** ejecutar recorridos con datos descartables de los tres roles, en Pendiente/En gestión/Cerrado, completo/incompleto, con/sin contacto, con/sin localización y con/sin resultados. Comprobar que cada ID de la matriz siga accesible bajo su condición. Revisar las escrituras no probadas solo en ese entorno, incluyendo importación, normalización y confirmaciones. La auditoría entregada propone la reorganización; no cambia ni publica la aplicación.

