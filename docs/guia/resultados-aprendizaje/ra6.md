---
hide:
  - navigation
---

# RA6. Administra servicios de mensajería instantánea, noticias y listas de distribución, verificando y asegurando el acceso de los usuarios.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA6` |
| **Peso en el módulo** | **12 %** |
| **Unidad didáctica asociada** | [UD6. Mensajería instantánea, noticias y listas de distribución](../../temario/ud06/index.md) |
| **Boletín de prácticas** | [Boletín UD6](../../ejercicios/ud06.md) |
| **Número de criterios** | 8 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE6a** | Se han descrito los servicios de mensajería instantánea, noticias y listas de distribución. | 10 % | 1,20 % |
| **CE6b** | Se ha instalado y configurado el servicio de mensajería instantánea. | 15 % | 1,80 % |
| **CE6c** | Se han utilizado clientes gráficos y de texto de mensajería instantánea. | 10 % | 1,20 % |
| **CE6d** | Se ha instalado y configurado el servicio de noticias. | 15 % | 1,80 % |
| **CE6e** | Se ha instalado y configurado el servicio de listas de distribución. | 15 % | 1,80 % |
| **CE6f** | Se han determinado el tipo de lista y los modos de acceso permitidos. | 10 % | 1,20 % |
| **CE6g** | Se han creado cuentas de usuario y verificado el acceso a los servicios de mensajería instantánea, noticias y listas de distribución. | 15 % | 1,80 % |
| **CE6h** | Se ha elaborado documentación relativa a la instalación, configuración y recomendaciones de uso de los servicios de mensajería instantánea, noticias y listas de distribución. | 10 % | 1,20 % |
| **Total** | **8 criterios de evaluación** | **100 %** | **12,00 %** |

---

## Rúbrica de evaluación (UD6 · Mensajería, noticias y listas)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue de **Matrix (Synapse)**, **XMPP (Prosody)**, servicios de **noticias/sindicación (RSS/Atom, FreshRSS / NNTP)** y **listas de distribución (Mailman 3)** trabajados en el [Boletín UD6](../../ejercicios/ud06.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE6a** *(10 %)*<br>Descripción de servicios | Confunde mensajería instantánea, noticias y listas de correo. | Describe un servicio omitiendo protocolos y modelos de arquitectura. | Describe mensajería instantánea (**Matrix**, **XMPP**, IRC), noticias (**NNTP** y sindicación **RSS/Atom**) y listas de distribución (**Mailman 3**). | Compara modelos centralizados frente a federados, soberanía del dato y cifrado E2EE (Olm/Megolm, OMEMO). | Justifica qué combinación de canales implantar en una organización según inmediatez, persistencia y trazabilidad. |
| **CE6b** *(15 %)*<br>Servidor de mensajería | El servidor no arranca ni acepta conexiones de clientes. | Instala Synapse o Prosody sin TLS ni proxy inverso configurado. | Instala y configura **Matrix/Synapse** o **XMPP/Prosody** sobre TLS/HTTPS con salas/canales operativos y registro controlado. | Configura proxy inverso Nginx con delegación `.well-known` o registros DNS `SRV` (`_xmpp-client._tcp`) y persistencia en BD. | Habilita salas con cifrado extremo a extremo (E2EE/OMEMO), control de cuotas de adjuntos y política de federación restringida. |
| **CE6c** *(10 %)*<br>Clientes gráficos y texto | No prueba clientes o solo conecta a un servicio público externo. | Utiliza solo cliente gráfico sin probar cliente de terminal. | Conecta al servidor propio desde **cliente gráfico** (Element / Gajim / Dino) y **cliente en modo texto** (`profanity`, `gomuks` o `weechat`) intercambiando mensajes en directo. | Verifica el estado de cifrado TLS/E2EE, presencia y transferencia de ficheros entre ambos tipos de cliente. | Automatiza el envío de alertas de monitorización del sistema hacia una sala de chat mediante webhook/bot CLI. |
| **CE6d** *(15 %)*<br>Servicio de noticias | No instala ni configura ningún servidor de noticias ni agregador. | Instala el servicio sin canales/grupos ni clientes conectados. | Instala y configura un servicio de noticias/sindicación (**FreshRSS** autoalojado con feeds propios RSS/Atom o servidor **NNTP** con `leafnode`/`INN2`) verificando publicación y lectura. | Genera un feed RSS/Atom corporativo válido servido por HTTPS y lo consume desde el agregador y clientes CLI/gráficos. | Integra autenticación de usuarios, categorías de noticias internas y validación estricta de sintaxis XML/Atom. |
| **CE6e** *(15 %)*<br>Listas de distribución | No logra instalar ni integrar la lista de correo. | Instala Mailman 3 pero sin enlace operativo con Postfix ni interfaz web. | Instala y configura **Mailman 3** (Core + Postorius/HyperKitty) integrado con el MTA (Postfix) creando al menos una lista funcional. | Configura archivos históricos de mensajes (HyperKitty), cabeceras `List-Id`/`List-Unsubscribe` y compatibilidad DMARC (`dmarc_mitigate_action`). | Despliega la pila completa de Mailman 3 en Docker Compose con TLS, copias de seguridad y prueba real de distribución a varios suscriptores. |
| **CE6f** *(10 %)*<br>Tipos de lista y acceso | No distingue tipos de listas ni políticas de moderación. | Crea una lista por defecto sin ajustar suscripción ni permisos de envío. | Define y configura políticas diferenciadas: **lista abierta/de debate**, **lista moderada** y **lista de solo anuncio** (suscripción abierta/confirmada/cerrada). | Verifica en práctica que un mensaje no autorizado queda retenido en cola de moderación hasta su aprobación o rechazo. | Diseña una matriz completa de listas corporativas (pública, departamento, alertas) con control de tamaño, archivos privados y antispam. |
| **CE6g** *(15 %)*<br>Cuentas y verificación | No crea usuarios o fallan los accesos en varios servicios. | Crea usuarios solo en uno de los tres servicios del RA. | Crea cuentas de usuario y verifica el acceso autenticado y el intercambio real de información en mensajería, noticias y listas. | Aplica contraseñas seguras, deshabilita registro público abierto y verifica permisos diferenciados (administrador, moderador, usuario). | Comprueba trazas en logs de los tres servicios y demuestra el aislamiento entre usuarios autorizados y no autorizados. |
| **CE6h** *(10 %)*<br>Documentación | No documenta los despliegues ni las recomendaciones de uso. | Entrega notas dispersas sin parámetros de conexión para clientes. | Documenta instalación, configuración, altas de usuarios, políticas de acceso y normas de uso responsable de los tres servicios. | Incluye guía rápida para clientes gráficos/CLI, esquema de puertos/DNS y solución de problemas de conexión y moderación. | Redacta un manual corporativo completo en Markdown versionado en Git con evidencias verificables de cada servicio. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
