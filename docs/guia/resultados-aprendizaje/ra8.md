---
hide:
  - navigation
---

# RA8. Administra servicios de vídeo identificando las necesidades de distribución y adaptando los formatos.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA8` |
| **Peso en el módulo** | **10 %** |
| **Unidad didáctica asociada** | [UD8. Servicios de vídeo en streaming y videoconferencia](../../temario/ud08/index.md) |
| **Boletín de prácticas** | [Boletín UD8](../../ejercicios/ud08.md) |
| **Número de criterios** | 9 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE8a** | Se ha descrito la funcionalidad del servicio de vídeo. | 8 % | 0,80 % |
| **CE8b** | Se ha instalado y configurado un servidor de vídeo. | 16 % | 1,60 % |
| **CE8c** | Se ha configurado el cliente para el acceso al servidor de vídeo. | 10 % | 1,00 % |
| **CE8d** | Se han reconocido y utilizado formatos de compresión de vídeo digital. | 12 % | 1,20 % |
| **CE8e** | Se han utilizado técnicas de sindicación y suscripción de vídeo. | 10 % | 1,00 % |
| **CE8f** | Se han descrito las características y protocolos utilizados en el servicio de videoconferencia. | 12 % | 1,20 % |
| **CE8g** | Se han instalado y configurado herramientas gráficas para realizar videoconferencia. | 12 % | 1,20 % |
| **CE8h** | Se han utilizado herramientas gráficas y navegadores para realizar videoconferencias. | 10 % | 1,00 % |
| **CE8i** | Se ha elaborado documentación relativa a la instalación y administración del servidor de vídeo y del servicio de videoconferencia. | 10 % | 1,00 % |
| **Total** | **9 criterios de evaluación** | **100 %** | **10,00 %** |

---

## Rúbrica de evaluación (UD8 · Vídeo en streaming y videoconferencia)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue de **MediaMTX / Nginx-RTMP**, transcodificación **FFmpeg** (**AV1/H.264/HEVC**), streaming adaptativo **HLS/DASH**, **WebRTC** y videoconferencia (**Jitsi Meet**) trabajados en el [Boletín UD8](../../ejercicios/ud08.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE8a** *(8 %)*<br>Funcionalidad vídeo | No diferencia VOD, directo adaptativo y baja latencia. | Describe vídeo online sin explicar segmentación ni protocolos. | Describe arquitectura de distribución de vídeo: ingesta (**RTMP/SRT/WHIP**), transcodificación, entrega adaptativa (**HLS/DASH**) y baja latencia (**WebRTC/WHEP**). | Compara latencia, escalabilidad y compatibilidad entre HLS, LL-HLS, MPEG-DASH y WebRTC justificando el ancho de banda requerido. | Diseña una topología completa (origen, transcodificación multi-resolución ABR y entrega vía proxy/CDN) adaptada a un caso real. |
| **CE8b** *(16 %)*<br>Servidor de vídeo | No logra arrancar el servidor ni aceptar ingesta de vídeo. | Arranca MediaMTX o Nginx-RTMP sin restringir publicación ni generar salida reproducible. | Instala y configura **MediaMTX** (o **Nginx-RTMP**) recibiendo ingesta con **FFmpeg/OBS** y sirviendo el directo por **HLS** y **WebRTC**. | Restringe publicación mediante credenciales/claves de emisión, configura TLS/HTTPS y verifica la generación de listas `.m3u8` y segmentos `.m4s`/`.ts`. | Despliega un pipeline reproducible en Docker Compose con escalera adaptativa ABR (1080p/720p/480p) y métricas Prometheus activas. |
| **CE8c** *(10 %)*<br>Cliente de acceso | No consigue reproducir el flujo servido por el servidor de vídeo. | Reproduce solo en local sin probar clientes externos ni reproductor web. | Configura clientes emisores (**OBS Studio** / **FFmpeg**) y receptores (**VLC**, `mpv` y navegador con `hls.js` / reproductor WebRTC) para consumir el servicio. | Verifica estadísticas de reproducción (fotogramas perdidos, resolución activa, latencia real) comparando HLS frente a WebRTC. | Integra un portal web propio con reproductor HTML5 adaptativo y selector de protocolo (HLS / WebRTC) bajo HTTPS. |
| **CE8d** *(12 %)*<br>Compresión y códecs | Confunde contenedor (`.mp4`, `.mkv`, `.webm`) con códec de vídeo. | Cita H.264 sin comprender GOP, *bitrate* ni eficiencia de nuevos códecs. | Reconoce contenedores y códecs (**H.264/AVC**, **H.265/HEVC**, **VP9**, **AV1**) y transcodifica/segmenta vídeo usando **FFmpeg** e inspeccionando con `ffprobe`. | Ajusta parámetros clave (`-crf`, `-preset`, `-g` tamaño de GOP, `keyint`, `-movflags +faststart`) comparando peso y calidad resultante. | Genera variantes multi-códec (H.264 compatible + AV1 eficiente) y empaqueta una escalera adaptativa HLS/DASH válida. |
| **CE8e** *(10 %)*<br>Sindicación de vídeo | No genera ningún feed ni canal de suscripción de vídeo. | Crea un XML incompleto sin `<enclosure>` ni tipos MIME de vídeo. | Publica un **feed RSS/Atom de vídeopodcast** (o instancia **PeerTube** / feed propio) con archivos MP4/WebM válidos y verifica la suscripción en un cliente. | Valida los metadatos de duración, miniatura y tamaño exacto en bytes y comprueba la descarga/reproducción por rangos HTTP. | Integra sindicación automática de grabaciones generadas por MediaMTX en un feed RSS accesible desde agregadores. |
| **CE8f** *(12 %)*<br>Protocolos videoconferencia | Desconoce qué es WebRTC, SIP o cómo atraviesan NAT. | Nombra WebRTC o SIP sin explicar señalización, STUN/TURN ni cifrado. | Describe protocolos de videoconferencia: **WebRTC**, **SIP/SDP**, **RTP/SRTP**, **DTLS** y travesía NAT mediante **ICE (STUN/TURN)**, así como topologías Mesh, MCU y SFU. | Explica por qué la topología **SFU** (como Jitsi Videobridge) escala mejor que Mesh y cuándo resulta imprescindible un servidor TURN (`coturn`). | Analiza en `chrome://webrtc-internals` o logs de servidor el intercambio ICE, códecs negociados, pérdida de paquetes y tasa de bits. |
| **CE8g** *(12 %)*<br>Herramientas videoconferencia | No instala ni configura servidor ni clientes de videoconferencia. | Despliega una herramienta sin cifrado HTTPS (impidiendo acceso a cámara/micrófono). | Instala y configura una solución gráfica/autoalojada de videoconferencia (**Jitsi Meet** con Docker Compose o cliente gráfico SIP/Jitsi) con TLS operativo. | Configura autenticación de creación de salas (`ENABLE_AUTH=1`), puertos UDP media (`10000`) y verificación de acceso a cámara, audio y pantalla compartida. | Añade soporte `coturn` (TURN/TLS) para atravesar cortafuegos estrictos y activa cifrado extremo a extremo en salas de Jitsi. |
| **CE8h** *(10 %)*<br>Pruebas aplicación y navegador | No realiza pruebas de llamada reales entre participantes. | Prueba únicamente una pestaña aislada sin verificar audio, vídeo ni compartición. | Realiza pruebas de videoconferencia entre dos o más participantes combinando **navegador web** y **aplicación gráfica** (Jitsi Meet Desktop / Linphone / Element Call). | Comprueba calidad adaptativa, compartición de pantalla, chat de sala y moderación (silencio, sala de espera). | Verifica conectividad y estadísticas WebRTC (latencia RTT, resolución, códec VP8/VP9/AV1 y ancho de banda) durante la sesión. |
| **CE8i** *(10 %)*<br>Documentación | No documenta instalación ni configuración de vídeo y videoconferencia. | Entrega comandos sueltos sin arquitectura, puertos ni guía de uso. | Documenta despliegue de MediaMTX/FFmpeg, perfiles de compresión, feed de vídeo, servidor de videoconferencia y recomendaciones para usuarios. | Incluye tabla completa de puertos TCP/UDP (`1935`, `8888`, `8889`, `10000/udp`, `443`), requisitos de ancho de banda y resolución de incidencias NAT/TLS. | Entrega una memoria técnica profesional en Markdown versionada en Git con pruebas reproducibles de streaming y videoconferencia. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
