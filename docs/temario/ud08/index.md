---
hide:
  - navigation
---

# UD8. Servicios de vídeo en streaming y videoconferencia

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA8. Administra servicios de vídeo identificando las necesidades de distribución y adaptando los formatos.](../../guia/resultados-aprendizaje/ra8.md) |
| **Peso en el módulo** | **10 %** (`CE8a`–`CE8i`) |
| **Temas clave** | Pipeline de vídeo (ingesta **RTMP/SRT/WHIP**, transcodificación, entrega adaptativa **HLS/DASH** y baja latencia **WebRTC/WHEP**), despliegue de **MediaMTX** (y **Nginx-RTMP**), códecs (**H.264**, **HEVC**, **VP9**, **AV1**) con **FFmpeg**, sindicación de vídeopodcast/PeerTube, protocolos de videoconferencia (**WebRTC**, **SIP/SDP**, **RTP/SRTP**, **ICE/STUN/TURN**, **SFU**) y servidor **Jitsi Meet** con TLS |
| **Boletín práctico** | [Boletín UD8 — Actividades y casos prácticos](../../ejercicios/ud08.md) |

---

## 1. Arquitectura de distribución de vídeo y códecs modernos

Un servicio de vídeo en red se organiza en tres etapas: **ingesta** (cámara / **OBS Studio** / **FFmpeg** mediante RTMP, SRT o WHIP), **procesamiento/empaquetado** (servidor de medios generando variantes de resolución **ABR**) y **entrega** al espectador:

| Protocolo de entrega | Latencia típica | Escalabilidad | Caso de uso óptimo |
| :--- | :---: | :--- | :--- |
| **HLS (`.m3u8` + `.m4s`/`.ts`) / MPEG-DASH (`.mpd`)** | `4–15 s` *(LL-HLS `2–4 s`)* | Masiva (cacheable en Nginx y CDN) | Retransmisiones masivas, eventos, VOD adaptativo |
| **WebRTC / WHEP** | **`< 0,5 s`** | Media (requiere **SFU**) | Videoconferencia, aulas interactivas, control remoto |
| **RTMP / SRT** | `1–3 s` | Ingesta punto a punto | Envío fiable desde OBS Studio hasta el servidor origen |

<iframe class="anatomy-embed" src="../../assets/ud08/pipeline-video-hls-webrtc.html" loading="lazy"></iframe>

### Contenedores y códecs de vídeo (`FFmpeg` / `ffprobe`)

No confundas **contenedor** (`.mp4`, `.mkv`, `.webm`, `.ts`) con **códec** (el algoritmo de compresión interno):

- **H.264 (AVC):** compatibilidad universal del 100 % en navegadores y móviles.
- **H.265 (HEVC) / VP9:** ~35–45 % menos bitrate que H.264 a igual calidad.
- **AV1:** códec abierto y libre de regalías (AOMedia) con la máxima eficiencia actual (~50 % menos bitrate que H.264).

```bash
# Optimizar MP4 para streaming progresivo web (-movflags +faststart coloca el átomo moov al inicio)
ffmpeg -i clase.mkv -c:v libx264 -crf 23 -preset medium -g 60 -c:a aac -b:a 128k -movflags +faststart clase_web.mp4

# Empaquetado HLS directo con FFmpeg (segmentos de 4 segundos)
ffmpeg -i clase_web.mp4 -c copy -hls_time 4 -hls_playlist_type vod -hls_segment_filename "seg_%03d.ts" index.m3u8
```

---

## 2. Servidor de streaming de vídeo: **MediaMTX**

**MediaMTX** es un servidor de medios ligero, moderno y en un único binario (o imagen Docker `bluenviron/mediamtx`) que recibe ingesta por **RTMP/RTSP/SRT/WHIP** y publica automáticamente el mismo flujo en **HLS (`:8888`)** y **WebRTC (`:8889`)** con autenticación:

```yaml
# mediamtx.yml (fragmento esencial)
hlsAddress: :8888
hlsVariant: lowLatency
webrtcAddress: :8889
rtmpAddress: :1935

authInternalUsers:
  - user: emisor_asir
    pass: ClaveEmision#2026
    permissions:
      - action: publish
        path: aula
  - user: any
    permissions:
      - action: read
        path: aula
```

```bash
# Publicar flujo RTMP desde FFmpeg (o desde OBS Studio) hacia MediaMTX
ffmpeg -re -i demo.mp4 -c:v libx264 -preset veryfast -b:v 2500k -g 60 -c:a aac \
  -f flv rtmp://emisor_asir:ClaveEmision%232026@127.0.0.1:1935/aula
```

Consumo inmediato:
- **HLS:** `http://<servidor>:8888/aula/index.m3u8` (reproducible en VLC, `mpv` o navegador con `hls.js`).
- **WebRTC baja latencia:** `http://<servidor>:8889/aula/` directamente en el navegador.

### Sindicación de vídeo (*Vídeopodcast* y PeerTube)

Un **vídeopodcast** emplea el mismo estándar **RSS 2.0** de la UD7 apuntando su `<enclosure>` a ficheros `video/mp4` o `video/webm`. En entornos educativos autoalojados, plataformas federadas como **PeerTube** generan automáticamente feeds RSS/Atom y transcodificación HLS/WebTorrent.

---

## 3. Videoconferencia: **WebRTC**, **ICE/STUN/TURN**, **SFU** y **Jitsi Meet**

Para comunicaciones bidireccionales en tiempo real con latencia sub-segundo se combinan:

- **Señalización:** **SIP/SDP** (telefonía VoIP clásica) o WebSockets/XMPP (en **WebRTC**).
- **Transporte multimedia cifrado:** **RTP/SRTP** sobre UDP protegido con **DTLS** (cifrado obligatorio en WebRTC).
- **Travesía NAT (**ICE**):** los clientes descubren su IP pública mediante **STUN**; cuando ambos extremos están tras cortafuegos estrictos o NAT simétrico, el tráfico se retransmite de forma cifrada a través de un servidor **TURN** (`coturn`).
- **Topologías multiusuario:** **Mesh** (cada cliente envía a todos, no escala más allá de 4–5 personas), **MCU** (mezcla y recodifica vídeo en servidor, altísima CPU) y **SFU (*Selective Forwarding Unit*)** —el estándar moderno de **Jitsi Videobridge**—, que reenvía flujos selectivamente sin recodificar vídeo.

<iframe class="anatomy-embed" src="../../assets/ud08/arquitectura-webrtc-jitsi-sfu.html" loading="lazy"></iframe>

### Despliegue autoalojado de **Jitsi Meet** con Docker Compose

Jitsi Meet exige **HTTPS obligatorio** (los navegadores bloquean `getUserMedia()` de cámara y micrófono sobre HTTP plano) y expone los puertos `443/tcp` (web/señalización) y `10000/udp` (media SRTP del Videobridge **JVB**). En `.env` se configura `ENABLE_AUTH=1` y `ENABLE_GUESTS=1` para que solo usuarios autenticados puedan abrir nuevas salas, y `coturn` para garantizar conectividad desde redes escolares restrictivas.

---

## 4. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Arquitectura de vídeo en red, códecs (`H.264`/`AV1`) y empaquetado HLS con **FFmpeg** | `CE8a`, `CE8d` | [Ir a Act. 1](../../ejercicios/ud08.md#act-1-codecs-ffmpeg-hls) |
| **Act. 2** | Despliegue de servidor **MediaMTX** con autenticación, ingesta RTMP y clientes HLS/WebRTC | `CE8b`, `CE8c` | [Ir a Act. 2](../../ejercicios/ud08.md#act-2-mediamtx-ingesta-clientes) |
| **Act. 3** | Publicación y validación de un **feed RSS de vídeopodcast** (`video/mp4`) | `CE8e` | [Ir a Act. 3](../../ejercicios/ud08.md#act-3-sindicacion-videopodcast) |
| **Act. 4** | Protocolos WebRTC/SFU, despliegue de **Jitsi Meet** (HTTPS), pruebas y documentación | `CE8f`, `CE8g`, `CE8h`, `CE8i` | [Ir a Act. 4](../../ejercicios/ud08.md#act-4-jitsi-webrtc-documentacion) |

---

## 5. Recursos y lecturas complementarias

- [MediaMTX Official Repository & Documentation](https://github.com/bluenviron/mediamtx)
- [Jitsi Meet Self-Hosting Guide (Docker)](https://jitsi.github.io/handbook/docs/devops-guide/devops-guide-docker/)
- [WebRTC Architecture & ICE/STUN/TURN (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
- [Vídeos explicativos de la UD8](../../recursos/videos.md#ud8-servicios-de-video-y-videoconferencia)
