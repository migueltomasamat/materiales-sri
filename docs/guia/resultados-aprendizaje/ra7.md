---
hide:
  - navigation
---

# RA7. Administra servicios de audio identificando las necesidades de distribución y adaptando los formatos.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA7` |
| **Peso en el módulo** | **10 %** |
| **Unidad didáctica asociada** | [UD7. Servicios de audio en streaming y podcasting](../../temario/ud07/index.md) |
| **Boletín de prácticas** | [Boletín UD7](../../ejercicios/ud07.md) |
| **Número de criterios** | 8 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE7a** | Se ha descrito la funcionalidad del servicio de audio. | 10 % | 1,00 % |
| **CE7b** | Se ha instalado y configurado un servidor de distribución de audio. | 18 % | 1,80 % |
| **CE7c** | Se ha instalado y configurado el cliente para el acceso al servidor de audio. | 12 % | 1,20 % |
| **CE7d** | Se han reconocido y utilizado formatos de audio digital. | 14 % | 1,40 % |
| **CE7e** | Se han utilizado herramientas de reproducción de audio en el cliente. | 12 % | 1,20 % |
| **CE7f** | Se han utilizado servicios de audio a través del navegador. | 12 % | 1,20 % |
| **CE7g** | Se han utilizado técnicas de sindicación y suscripción de audio. | 12 % | 1,20 % |
| **CE7h** | Se ha elaborado documentación relativa a la instalación y administración del servidor de audio. | 10 % | 1,00 % |
| **Total** | **8 criterios de evaluación** | **100 %** | **10,00 %** |

---

## Rúbrica de evaluación (UD7 · Servicios de audio y podcasting)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue de **Icecast2**, clientes fuente **Liquidsoap/FFmpeg**, formatos **Opus/AAC/MP3/FLAC**, reproducción web HTML5 y **podcasting RSS** trabajados en el [Boletín UD7](../../ejercicios/ud07.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE7a** *(10 %)*<br>Funcionalidad del servicio | No distingue descarga progresiva de *streaming* en directo ni los roles implicados. | Describe *streaming* de forma genérica sin diferenciar fuente, servidor y oyentes. | Describe la arquitectura **fuente → servidor de streaming → oyentes**, *buffering*, latencia, ancho de banda y casos de uso (radio online, podcast, música bajo demanda). | Calcula el ancho de banda agregado necesario según tasa de bits (*bitrate*) y oyentes concurrentes, diferenciando *unicast* y *multicast*. | Evalúa necesidades de escalado con servidores *relay* de Icecast2 y entrega mediante proxy inverso HTTPS. |
| **CE7b** *(18 %)*<br>Servidor Icecast2 | Icecast2 no arranca o mantiene contraseñas por defecto inseguras. | Instala Icecast2 sin configurar límites de oyentes ni puntos de montaje. | Instala y configura **Icecast2** (`icecast.xml`) cambiando contraseñas (`source`/`relay`/`admin`), fijando límites y publicando puntos de montaje (`/radio.opus`, `/radio.mp3`). | Alimenta Icecast2 con **Liquidsoap** o **FFmpeg**, habilita punto de respaldo (*fallback-mount*) y publica el flujo detrás de proxy inverso **HTTPS/Nginx**. | Automatiza la emisión continua en Docker Compose con metadatos dinámicos (`ICY`), panel JSON (`/status-json.xsl`) y monitorización de oyentes. |
| **CE7c** *(12 %)*<br>Cliente emisor y oyente | No configura correctamente la conexión entre cliente y servidor. | Configura el cliente pero falla la autenticación o el punto de montaje. | Configura el cliente fuente (**FFmpeg** / **Liquidsoap** / **BUTT**) para enviar audio al servidor y clientes oyentes para conectarse al punto de montaje. | Ajusta parámetros de reconexión, tamaño de búfer, metadatos y autenticación segura en el cliente emisor. | Configura emisión multi-calidad simultánea (p. ej. Opus 64 kbps y MP3 128 kbps) verificando estabilidad en ambos puntos de montaje. |
| **CE7d** *(14 %)*<br>Formatos de audio | Confunde contenedores con códecs o desconoce compresión con/sin pérdida. | Cita MP3 y WAV sin analizar *bitrate*, frecuencia de muestreo ni eficiencia. | Reconoce formatos sin comprimir (**WAV/PCM**), sin pérdida (**FLAC**) y con pérdida (**Opus, AAC, MP3, Vorbis**) y transcodifica ficheros con **FFmpeg**. | Inspecciona flujos con `ffprobe` comparando tamaño, calidad perceptual y compatibilidad de **Opus** frente a **MP3/AAC**. | Selecciona y justifica el perfil óptimo (frecuencia, canales, VBR/CBR y normalización de sonoridad `loudnorm` a `-16 LUFS`) según escenario. |
| **CE7e** *(12 %)*<br>Reproductores cliente | No comprueba la reproducción del stream desde herramientas cliente. | Prueba solo un archivo local sin conectarse al servidor de streaming. | Reproduce el flujo en directo desde reproductores de escritorio y consola (**VLC**, `mpv` o `ffplay`) verificando metadatos y estabilidad. | Exporta y abre listas de reproducción (`.m3u` / `.pls`) apuntando a Icecast2 y analiza estadísticas de códec/búfer en el reproductor. | Diagnostica cortes, *underruns* y desincronizaciones interpretando estadísticas de `mpv`/VLC y logs de Icecast2. |
| **CE7f** *(12 %)*<br>Audio en navegador | No integra la reproducción de audio vía web. | Incrusta una etiqueta `<audio>` sin compatibilidad de formatos ni verificación. | Publica una página web servida por Nginx/Apache con reproductor **HTML5 `<audio>`** y múltiples `<source>` (`audio/ogg; codecs=opus`, `audio/mpeg`) consumiendo Icecast2. | Consulta `/status-json.xsl` desde JavaScript para mostrar en tiempo real título en emisión, códec y número de oyentes. | Asegura ausencia de contenido mixto (HTTPS completo), cabeceras CORS adecuadas y reproducción verificada en varios navegadores. |
| **CE7g** *(12 %)*<br>Sindicación y podcasting | Desconoce qué es un feed RSS de podcast o la etiqueta `<enclosure>`. | Escribe un XML incompleto o inválido sin metadatos de episodios. | Crea y publica un **feed RSS 2.0 de podcast** válido con etiquetas `<enclosure>` (URL, longitud en bytes y tipo MIME) y metadatos `itunes:*`, verificando la suscripción desde un cliente podcatcher. | Valida el feed XML, sirve los episodios con soporte de `Range Requests` (`206 Partial Content`) en Nginx y comprueba descargas/reproducción. | Automatiza la generación del feed RSS desde metadatos de ficheros de audio y verifica compatibilidad con lectores y validadores de podcast. |
| **CE7h** *(10 %)*<br>Documentación | No documenta la instalación ni los puntos de montaje. | Adjunta `icecast.xml` sin instrucciones de emisión ni verificación. | Documenta instalación de Icecast2, puntos de montaje, comandos FFmpeg/Liquidsoap, reproductores probados y publicación del podcast. | Incluye tabla de cálculo de ancho de banda, perfiles de transcodificación, puertos/TLS y resolución de incidencias. | Entrega una guía operativa completa en Markdown versionada en Git lista para replicar la emisora y el feed de podcast. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
