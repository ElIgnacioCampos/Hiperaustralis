# D3 — MELIAZ LAB.6.23

**Sólo mundo de prueba.** No activar junto al Bridge estable.

## A. Inicio de combate y Actuar
1. Iniciar combate como GM.
2. Confirmar que el encabezado visible dice **Combate**, no Round 1 / Ronda 1.
3. Confirmar que el marcador aparece sin abrir manualmente el tracker.
4. Entrar como jugador con un Kona asignado y comprobar que **Actuar** se abre automáticamente.
5. Pasar a la ronda siguiente y comprobar la reapertura automática una sola vez.
6. Cerrar manualmente Actuar y provocar un refresco: no debe reabrirse repetidamente durante la misma ronda.

## B. Accesos N/A
- Kona sin Arma: el acceso de Ataque muestra N/A.
- Sin Gracia disponible: N/A.
- Sin Mascota: N/A.
- Sin Manifestación disponible: N/A.
- Con el recurso correspondiente disponible, comprobar que el acceso funcional conserva su acción e icono.

## C. Newén y steppers
1. En copia de prueba, dejar Newén en 1.
2. Gastar la última parte y comprobar estado **Incapacitado** en marcador.
3. Intentar iniciar una acción y una reacción: ambas deben rechazarse.
4. Recuperar una parte de Newén y comprobar que el estado dinámico deja de bloquear acciones.
5. Pulsar + y − varias veces, incluyendo clics rápidos. El valor debe actualizarse una vez por clic, sin quedar botón presionado ni parpadear la hoja.
6. Confirmar que no reaparecen textos legados durante el cambio.

## D. Manifestación y Auspicio
- El botón Manifestación no muestra marco ni sombra pasivos.
- La altura es aproximadamente el doble, creciendo hacia arriba.
- No tapa el campo ni el menú desplegable de Auspicio.
- No invade el marcador Descendiente.
- Probar hoja al 100% y a otra escala de ventana.

## E. Territorio y Lenguas
1. Probar con uno, dos y cuatro iconos de Territorio.
2. Confirmar que el arte completo cabe en cada slot, sin cortes ni invasión de slots vecinos.
3. Confirmar que la lengua propia aparece a la izquierda de Gracia y no ocupa slot.
4. Añadir una lengua adicional: debe ocupar uno de los cuatro slots de Territorio.
5. Comprobar persistencia después de cerrar y volver a abrir la hoja.

## F. Prestar ropa
1. Ayudante que aún no actuó: Prestar ropa consume su participación actual.
2. Ayudante que ya actuó, con otra acción todavía por resolverse: no puede ayudar como si fuese una segunda acción de la ronda actual.
3. Ayudante que ya actuó, cuando la acción pendiente es la última que cierra la ronda: puede prestar ropa; el +1 se aplica a esa acción.
4. Tras resolver y avanzar la ronda, el ayudante aparece con su primera participación ya consumida y no puede volver a actuar en esa ronda.
5. Comprobar que un helper no puede ayudar a dos acciones simultáneas.

## G. Quiebre y Defensas Rivales
1. Añadir al Actor Rival dos Items de tipo **Defensa**.
2. En una resolución con Quiebre, comprobar que el GM puede seleccionar la Defensa aplicable.
3. Confirmar que el Item elegido recibe el flag de Defensa rota y no vuelve a ofrecerse.
4. Confirmar que romper Defensa no descuenta Peso ni genera Herida automática.
5. Sin Defensa aplicable, confirmar fallback a Impacto y que el desgaste de Peso sigue siendo manual y condicionado por la intención.
6. Comprobar que la tarjeta registra el cambio de Peso `antes → después` cuando se confirma.

## H. Cierre
- Cerrar el combate y comprobar que el marcador termina correctamente.
- Repetir con un jugador desconectado/reconectado, si es posible.
- No migrar Actors de compendio en esta prueba. La auditoría Weichan/Patiperro sigue siendo de sólo lectura.
- Las imágenes de Armas no se modifican hasta aclarar si «sin trans…» se refiere a transparencia o traducción.
