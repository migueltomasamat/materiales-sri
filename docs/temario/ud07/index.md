---
hide:
  - navigation
---

# UD7. Servicios de audio en streaming y podcasting

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA7. Administra servicios de audio identificando las necesidades de distribución y adaptando los formatos.](../../guia/resultados-aprendizaje/ra7.md) |
| **Peso en el módulo** | **10 %** (`CE7a`–`CE7h`) |
| **Temas clave** | Arquitectura de streaming de audio (fuente → servidor → oyentes), cálculo de ancho de banda, despliegue de **Icecast2** (`icecast.xml`, puntos de montaje, *fallback-mount*, proxy inverso HTTPS), emisores **FFmpeg / Liquidsoap / BUTT**, códecs (**PCM/WAV**, **FLAC**, **Opus**, **AAC**, **MP3**), reproductores cliente (`VLC`/`mpv`) y **HTML5 `<audio>`**, y **podcasting RSS 2.0 (`<enclosure>`)** |
| **Boletín práctico** | [Boletín UD7 — Actividades y casos prácticos](../../ejercicios/ud07.md) |

---

## 1. Arquitectura del streaming de audio y cálculo de ancho de banda

Distribuir audio en red adopta dos modalidades principales:

- ***Streaming* en directo (*live*):** un **cliente fuente (*source client*)** como **Liquidsoap**, **FFmpeg** o **BUTT** codifica el audio y lo envía a un **servidor de distribución** (**Icecast2**), que replica el flujo hacia decenas o miles de **oyentes** por HTTP/HTTPS.
- **Audio bajo demanda y *podcasting*:** archivos pregrabados servidos por HTTP/HTTPS con soporte de `Accept-Ranges` (`206 Partial Content`) y descubiertos mediante sindicación **RSS 2.0**.

<iframe class="anatomy-embed" src="../../assets/ud07/flujo-streaming-icecast.html" loading="lazy"></iframe>

### Dimensionamiento de ancho de banda (*unicast*)

$$\text{Ancho de banda total} = N_{\text{oyentes}} \times \text{Bitrate} \times 1{,}10 \text{ (sobrecarga TCP/HTTP)}$$

Ejemplo: **200 oyentes** simultáneos escuchando una radio escolar en **Opus a 64 kbps** consumen $200 \times 64 \times 1{,}10 \approx \mathbf{14{,}1\ \text{Mbps}}$ (frente a **28,2 Mbps** en MP3 a 128 kbps con menor calidad perceptual).

---

## 2. Formatos y códecs de audio digital

| Formato / Códec | Compresión | Bitrate típico (estéreo) | Uso recomendado (2026) |
| :--- | :--- | :---: | :--- |
| **WAV (PCM)** | Sin compresión | `1 411 kbps` (CD 44,1 kHz/16 bit) | Edición y masterización en estudio (nunca para streaming web) |
| **FLAC** | Sin pérdida (*lossless*) | `700–1 000 kbps` | Archivo maestro y bibliotecas de alta fidelidad |
| **Opus (en `.ogg`/`.opus`)** | Con pérdida (abierto, IETF RFC 6716) | **`48–96 kbps`** | **Estándar moderno** para streaming web, podcasting y WebRTC (calidad superior a bajo bitrate) |
| **AAC (`.m4a`)** | Con pérdida | `96–128 kbps` | Excelente compatibilidad en dispositivos móviles y vídeo HLS |
| **MP3 (`.mp3`)** | Con pérdida (legado) | `128–192 kbps` | Máxima compatibilidad universal (punto de montaje secundario de respaldo) |

```bash
# Inspeccionar metadatos y bitrate de un archivo con ffprobe
ffprobe -hide_banner -v error -show_format -show_streams episodio01.wav

# Transcodificar y normalizar sonoridad a -16 LUFS (estándar podcast) en Opus y MP3
ffmpeg -i episodio01.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:a libopus -b:a 64k episodio01.opus
ffmpeg -i episodio01.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:a libmp3lame -b:a 128k episodio01.mp3
```

---

## 3. Instalación y configuración de **Icecast2** y clientes fuente

Cambia **siempre** las contraseñas por defecto (`hackme`) en `/etc/icecast2/icecast.xml` y publica Icecast2 detrás de un proxy inverso **Nginx con HTTPS** para evitar bloqueos de contenido mixto en navegadores modernos.

```xml
<icecast>
  <limits>
    <clients>200</clients>
    <sources>4</sources>
  </limits>
  <authentication>
    <source-password>FuenteSegura#2026</source-password>
    <relay-password>RelaySeguro#2026</relay-password>
    <admin-user>admin_radio</admin-user>
    <admin-password>AdminRadio#2026</admin-password>
  </authentication>
  <listen-socket>
    <bind-address>127.0.0.1</bind-address>
    <port>8000</port>
  </listen-socket>
  <mount type="normal">
    <mount-name>/radio.opus</mount-name>
    <fallback-mount>/offline.opus</fallback-mount>
    <fallback-override>1</fallback-override>
  </mount>
</icecast>
```

### Emisión hacia Icecast2 con **FFmpeg** o **Liquidsoap**

```bash
# Enviar flujo continuo Opus a Icecast2 desde FFmpeg
ffmpeg -re -stream_loop -1 -i programa.wav \
  -c:a libopus -b:a 64k -content_type audio/ogg -f ogg \
  icecast://source:FuenteSegura%232026@127.0.0.1:8000/radio.opus
```

Reproducción desde cliente escritorio/consola (`mpv https://radio.asir.local/radio.opus` o **VLC**) y desde navegador mediante **HTML5 `<audio>`** con respaldo multi-códec y consulta dinámica de `/status-json.xsl`:

```html
<audio controls preload="none">
  <source src="https://radio.asir.local/radio.opus" type="audio/ogg; codecs=opus">
  <source src="https://radio.asir.local/radio.mp3" type="audio/mpeg">
  Tu navegador no soporta audio HTML5.
</audio>
```

---

## 4. Sindicación de audio y **podcasting** (RSS 2.0)

Un **podcast** se distribuye mediante un fichero XML **RSS 2.0** con espacio de nombres `itunes` y la etiqueta clave **`<enclosure>`** que declara URL absoluta HTTPS, tamaño exacto en bytes (`length`) y tipo MIME (`audio/mpeg` o `audio/ogg`).

<iframe class="anatomy-embed" src="../../assets/ud07/codecs-podcast-rss.html" loading="lazy"></iframe>

```xml
<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd">
  <channel>
    <title>Radio Técnica ASIR</title>
    <link>https://radio.asir.local/</link>
    <description>Píldoras de administración de sistemas y redes</description>
    <language>es-es</language>
    <item>
      <title>Episodio 01: DNSSEC y DHCP con ISC Kea</title>
      <guid isPermaLink="false">asir-ep-01</guid>
      <pubDate>Mon, 12 Oct 2026 09:00:00 +0200</pubDate>
      <enclosure url="https://radio.asir.local/podcast/ep01.mp3" length="4812032" type="audio/mpeg" />
      <itunes:duration>05:00</itunes:duration>
    </item>
  </channel>
</rss>
```

---

## 5. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Arquitectura de streaming de audio, cálculo de ancho de banda y transcodificación con FFmpeg | `CE7a`, `CE7d` | [Ir a Act. 1](../../ejercicios/ud07.md#act-1-arquitectura-codecs-audio) |
| **Act. 2** | Despliegue seguro de **Icecast2** detrás de Nginx HTTPS y emisión con FFmpeg/Liquidsoap | `CE7b`, `CE7c` | [Ir a Act. 2](../../ejercicios/ud07.md#act-2-icecast2-emision-https) |
| **Act. 3** | Reproducción en clientes (`VLC`/`mpv`) y portal web HTML5 `<audio>` con `/status-json.xsl` | `CE7e`, `CE7f` | [Ir a Act. 3](../../ejercicios/ud07.md#act-3-reproduccion-cliente-web) |
| **Act. 4** | Publicación de un **podcast RSS 2.0** con `<enclosure>`, `Range Requests` y documentación | `CE7g`, `CE7h` | [Ir a Act. 4](../../ejercicios/ud07.md#act-4-podcast-rss-documentacion) |

---

## 6. Recursos y lecturas complementarias

- [Icecast 2 Official Documentation](https://icecast.org/docs/icecast-latest/)
- [Liquidsoap — Audio & Video Stream Generation Language](https://www.liquidsoap.info/doc-dev/)
- [FFmpeg Audio & Loudness Normalization Guide](https://ffmpeg.org/ffmpeg-filters.html#loudnorm)
- [Vídeos explicativos de la UD7](../../recursos/videos.md#ud7-servicios-de-audio-y-podcasting)
