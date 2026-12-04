# Auditoría de territorial.ai.studio — alcance público
> Informe inicial histórico. La auditoría fue ampliada tras recibir acceso autorizado a la versión de prueba: [ver informe de los tres roles, inventario y matriz](C:/Users/crist/Documents/Codex/espacios-comunitario/docs/auditoria-territorial-ux-ui.md).

Fecha: 1 de octubre de 2026, America/Santiago.
Fuente: inspección directa de https://territorial.ai.studio/ mediante navegador, árbol de accesibilidad, capturas y medidas de elementos renderizados. No se usó el código del repositorio como evidencia del sitio desplegado.

## 1. Resumen ejecutivo
La plataforma se presenta como «Casos Territoriales», de la Municipalidad de Las Condes, destinada al seguimiento y derivación social. El título del navegador es «Registro de Casos Sociales Las Condes». El acceso requiere una identidad y un PIN. Solo se pudo inspeccionar la pantalla de acceso; esta auditoría es parcial y no acredita cobertura de módulos internos.
La pantalla tiene una acción principal clara, agrupación simple y una estética con tarjeta blanca, esquinas redondeadas y azul institucional. Las mejoras comprobables son accesibilidad del control de visibilidad del PIN, tamaño de dos acciones y claridad del acceso manual. No hay evidencia suficiente para proponer un wizard territorial o arquitectura de IA.
No se ingresó en cuentas de profesionales, cambió claves, publicó contenido ni modificó registros. Se solicitó una sesión o cuenta de prueba autorizada para completar la revisión.

## 2. Mapa actual de territorial.ai.studio
```text
/ — Acceso: Casos Territoriales
├─ Identificación por listado (predeterminada)
├─ Identificación manual (alternativa dentro del mismo formulario)
├─ PIN + botón iconográfico
├─ Ingresar al sistema
└─ Política de Clave Segura
   └─ Anuncia cambio obligatorio del PIN inicial al primer ingreso
      [pantalla posterior no inspeccionada]
```
No se observaron enlaces públicos a dashboard, mapas, ajustes o resultados.

## 3. Inventario de funcionalidades accesibles
La frecuencia es una hipótesis de uso, no una medición. Los IDs representan capacidades; las ocho opciones nominales del selector se conservan como contenido del mismo control, sin repetir datos personales en el informe.

| ID | Nombre y tipo | Ubicación / función | Clase e importancia | Frecuencia probable | Dependencia | Estado inicial → interacción |
|---|---|---|---|---|---|---|
| F01 | Selector de usuario, select | Formulario / elegir cuenta entre ocho entradas | Principal, alta | Cada ingreso | Modo listado | Sin selección → selección; envío vacío enfoca selector y muestra validación nativa |
| F02 | Cambiar modo, botón | Bajo identidad / alternar listado y escritura | Secundaria, media | Ocasional | Ninguna | «¿No aparece su nombre? Escribir manualmente» → «← Elegir de los nombres registrados» |
| F03 | Usuario manual, input | Sustituye selector / escribir identidad | Contextual, alta | Ocasional | F02 | Oculto → visible y enfocado; retorno repone selector |
| F04 | PIN, input | Bajo identidad / introducir clave | Principal, alta | Cada ingreso | Identidad | Vacío; no se introdujo una clave ni comprobó autenticación |
| F05 | Botón iconográfico del PIN | Extremo derecho del campo / aparente visibilidad de clave | Secundaria, media | Ocasional | F04 | Visible sin nombre accesible; efecto no comprobado con una clave |
| F06 | Ingresar al sistema, submit | Bajo PIN / iniciar acceso | Principal, alta | Cada ingreso | F01 o F03 + F04 | Habilitado → envío vacío muestra «Selecciona un elemento de la lista» |
| F07 | Política de Clave Segura, información | Bajo submit / explicar primer acceso | Contextual, alta | Primer ingreso | Cuenta inicial o migrada | Visible; anuncia PIN inicial y cambio obligatorio; flujo anunciado no probado |

Contenido adicional conservado: identidad municipal, icono, título y descripción de propósito. No son capacidades operativas adicionales.

## 4. Auditoría UX/UI
| Severidad | Evidencia | Consecuencia y recomendación |
|---|---|---|
| Alto | F05 carece de texto, aria-label y title; área medida 18×18 px | No comunica su función a tecnologías de asistencia y es difícil de pulsar. Añadir nombre dinámico «Mostrar PIN»/«Ocultar PIN» y área de 44×44 px |
| Medio | F02 mide aproximadamente 16 px de alto | Acceso alternativo difícil de activar. Ampliar área sin competir con el submit |
| Medio | F03 mantiene label «Usuario (Nombre)»; no se comprobó guía sobre formato de identidad | La alternativa no explica con precisión cómo debe escribirse un nombre reconocido. Añadir ayuda basada en las reglas reales del servidor |
| Bajo | Título del navegador y encabezado usan nombres diferentes | Alinear denominación para facilitar orientación entre pestañas |
| Bajo | Labels rosados pese a no existir un error inicial | Reservar el color de error para errores efectivos y usar texto neutral para labels |

Jerarquía: título, explicación, identidad, PIN y CTA forman una secuencia clara. El botón principal mide 44 px de alto. No se observó saturación de opciones que justifique invocar Miller como límite numérico ni dividir este formulario. Hick favorece conservar el listado como entrada inicial y presentar escritura como alternativa. La divulgación progresiva ya existe en F03. Fitts sustenta las mejoras de F02 y F05.
Navegación: no hay un árbol interno observable; no se puede evaluar breadcrumbs o retorno entre módulos. Formularios: asociación de labels reconocible en el árbol; validación del selector vacío comprobada; validación del PIN y errores de servidor pendientes. Feedback: mensaje nativo visible para selección vacía; cargas, guardado y generación no observados.

## 5. Problemas principales detectados
1. Botón del PIN sin nombre accesible y demasiado pequeño.
2. Acción de cambio de identificación con área vertical reducida.
3. Falta de evidencia autenticada para comprobar la experiencia central.
El tercer punto limita la auditoría; no se clasifica como defecto del producto que exista autenticación.

## 6. Flujo actual del usuario
```text
Abrir sitio → elegir usuario
              ↘ activar ingreso manual → escribir identidad
→ introducir PIN → Ingresar
```
Solo se comprobó la bifurcación de identificación y la validación vacía. El aviso declara cambio de PIN en primer acceso. No se verificó la transición autenticada ni el destino después del ingreso.

## 7. Arquitectura propuesta
Conservar el acceso en una pantalla, con identidad, PIN y CTA en ese orden. Mantener la alternativa manual junto a identidad, con ayuda de formato. Mantener el aviso de política bajo el formulario. Conservar título, propósito y marca. Esta reorganización reduce errores y mejora comprensión sin ocultar capacidades.
La arquitectura de casos, derivaciones, mapas y ajustes queda pendiente: no se inventan módulos a partir del dominio.

## 8. Wizard propuesto
No aplicar wizard al acceso observado: añadir pasos separaría dos campos dependientes e incrementaría esfuerzo. Si el cambio obligatorio de PIN requiere una pantalla propia, su diseño debe evaluarse al acceder a una cuenta de prueba. No se propone un número de pasos para el trabajo territorial sin observarlo.

## 9. Lógica condicional
- modo = listado: mostrar F01 y acción para pasar a manual.
- modo = manual: mostrar F03 y acción de retorno F02.
- F04, F05 y F06 permanecen disponibles en ambos modos.
- error de identidad: mensaje asociado al control que lo causa; no marcar inicialmente todos los labels como error.
Preservar los valores al alternar modos es una recomendación por validar con pruebas de datos ficticios; no se comprobó el comportamiento actual con valores.

## 10. Arquitectura de integración IA
No se observaron acciones de IA. El nombre del dominio no prueba que exista generación, streaming, clasificación ni procesamiento territorial. No se describe una API ni una arquitectura interna supuesta. Se deberá inventariar cada acción autenticada y observar sus entradas, validaciones, ejecución, resultado y reintentos antes de diseñar su integración.

## 11. Estados del sistema
Observados: acceso preparado, identificación manual y selección vacía inválida. Anunciado: cambio obligatorio de PIN. No observados: connecting, processing, streaming, success, partial-success, retry o timeout de IA.
Para F06, como propuesta pendiente de observar el comportamiento del servicio: validar campos → mostrar «Comprobando acceso…» y bloquear solo el reenvío durante la solicitud → avanzar o explicar el error preservando identidad. Evitar porcentajes artificiales. Un skeleton no aporta valor al formulario de acceso; evaluar su uso en resultados internos cuando se conozca su estructura.

## 12. Diseño Soft UI
La pantalla ya usa tarjeta blanca, redondeo, azul y sombras suaves. Conservar azul institucional y moderar contraste ambiental del fondo oscuro si pruebas de legibilidad lo justifican. Propuesta para esta pantalla: superficies blancas, fondo #F5F7FA, texto #28323C, bordes #E5E9F0, radios de tarjeta 18 px y controles 12 px; espaciado 8/16/24/32 px. Elegir un azul con contraste verificado para texto blanco. Mantener labels neutrales, estados con texto e icono y focus visible. Estos tokens son propuestas, no valores extraídos del sitio.

## 13. Diseño de mapas y componentes territoriales
Ningún mapa accesible antes del ingreso. No se puede decidir panel/mapa, capas, leyendas, zoom o drawers. Pendiente de inspección real.

## 14. Responsive
Se solicitaron 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844 y 430×932. La herramienta aplicó algunos cambios de tamaño de forma diferida, por lo que no se acredita un resultado independiente para cada tamaño de tablet.
Mediciones efectivas confirmadas: 1920×1080, 1440×900, 1366×768, 768×1024, 390×844 y 430×932, sin exceso horizontal del documento en esas lecturas. En 390×844 se verificó visualmente la tarjeta completa; el mensaje nativo de validación se superpone temporalmente sobre controles, comportamiento del navegador. No se probaron teclado móvil, zoom 200%, tablas ni paneles autenticados. Repetir 1024×768 con dimensiones estabilizadas.

## 15. Accesibilidad
Hallazgo comprobado: F05 sin nombre accesible. Área de F05 18×18 px y F02 aproximadamente 16 px de alto; se recomienda 44×44 px para facilidad táctil. F06 alcanza 44 px de alto. El foco inicial y tras validación se observa en el selector; activar manual enfoca F03. No se realizó una auditoría completa de teclado o lector de pantalla. Contraste WCAG AA no cuantificado: no se declara cumplimiento o incumplimiento por apreciación visual. Verificar 4.5:1 para texto normal, 3:1 para texto grande y componentes aplicables, orden de tabulación, foco, zoom y anuncio de errores.

## 16. Wireframes
Acceso por listado:
```text
┌──────────────────────────────────────────┐
│ Municipalidad de Las Condes              │
│ Casos Territoriales                      │
│ Seguimiento y derivación social          │
│                                          │
│ Usuario                                  │
│ [Seleccionar nombre                  ▾]  │
│ [¿No aparece? Escribir manualmente]       │
│ PIN                                      │
│ [Clave                         Mostrar]  │
│ [           Ingresar al sistema        ] │
│ Política de Clave Segura                  │
│ Explicación del primer acceso             │
└──────────────────────────────────────────┘
```
Acceso manual: sustituir exclusivamente la fila del selector por «[Nombre según registro]», ayuda de formato y «[Elegir de los nombres registrados]». Mantener PIN, CTA y política.
Error de validación: mensaje debajo del campo afectado, foco en ese campo, valores preservados. No se dibujan pantallas internas no inspeccionadas.

## 17. Matriz de trazabilidad funcional
| ID | Función actual | Ubicación actual | Problema | Nueva ubicación | Paso | Visibilidad | Estado |
|---|---|---|---|---|---|---|---|
| F01 | Selector con sus ocho entradas | Identidad | Ninguno confirmado | Identidad | Acceso único | Principal | Conservado |
| F02 | Alternar identificación | Bajo identidad | Área reducida | Junto a ayuda de identidad | Acceso único | Principal | Reubicado |
| F03 | Nombre manual | Sustituye selector | Guía por precisar | Identidad | Acceso único | Al activar manual | Condicional |
| F04 | PIN | Bajo identidad | Ninguno confirmado | Credencial | Acceso único | Principal | Conservado |
| F05 | Botón iconográfico PIN | Dentro de PIN | Sin nombre; 18×18 px | Dentro de credencial | Acceso único | Principal | Conservado |
| F06 | Ingresar | Bajo PIN | Estados remotos no inspeccionados | Bajo credencial | Acceso único | Principal | Conservado |
| F07 | Política | Bajo CTA | Flujo anunciado no probado | Bajo formulario | Acceso único | Visible | Conservado |

Comprobación del alcance público: funciones encontradas = 7; funciones conservadas/reubicadas/condicionales = 7; funciones eliminadas = 0. IDs únicos coinciden entre inventario y matriz. Contenido institucional conservado. Esto no acredita el 100% de las capacidades de la plataforma: las capacidades detrás del ingreso siguen sin inventariar.

## 18. Prioridades de implementación
### Prioridad 1 — Crítica
Para completar la auditoría: disponer de cuenta de prueba autorizada y datos ficticios. No se constató un defecto crítico de UX en el alcance público.
### Prioridad 2 — Importante
Nombrar y ampliar F05; ampliar F02; verificar teclado, contraste y errores de autenticación. Validar la guía del nombre manual con reglas reales.
### Prioridad 3 — Refinamiento
Alinear títulos; neutralizar labels iniciales; ajustar superficies y espaciado sin modificar capacidades. Evaluar wizard, estados de IA, skeletons y mapas únicamente después de inspeccionar sus flujos reales.
