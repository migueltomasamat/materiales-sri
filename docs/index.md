---
hide:
  - navigation
  - toc
---

# Servicios de Red e Internet (SRI)

Apuntes, boletines de prácticas y recursos comunes del módulo **Servicios de Red e Internet (`0375`)** — **2.º de ASIR** *(IES Poeta Paco Mollà)*.

**Versión actual:** `v1.0.0` · [Historial de versiones](versiones.md)

!!! info "Contenidos comunes y gestión de grupo"
    En esta web encontrarás la teoría, los boletines de ejercicios y los recursos técnicos comunes del módulo. Las entregas evaluables, plazos concretos, pruebas y avisos particulares de cada grupo se gestionan en **Aules**.

## Acceso rápido

<div class="grid cards" markdown>

-   :lucide-book-open:{ .lg .middle } **Guía del módulo**

    ---

    Guía didáctica de la asignatura, resultados de aprendizaje (`RA1`–`RA8`), filtro interactivo de los 70 criterios de evaluación, rúbricas, bibliografía y contacto del docente.

    [:lucide-arrow-right: Ir a la guía](guia/index.md)

-   :lucide-layers:{ .lg .middle } **Temario**

    ---

    Ocho unidades didácticas completas: DNS (BIND9), DHCP (ISC Kea), Web (Nginx/Apache), FTPS/SFTP, Correo (Postfix/Dovecot), Mensajería y listas, Audio (Icecast2) y Vídeo/WebRTC (MediaMTX).

    [:lucide-arrow-right: Explorar el temario](temario/index.md)

-   :lucide-clipboard-list:{ .lg .middle } **Ejercicios y boletines**

    ---

    Boletines de prácticas guiadas y casos reales de despliegue, aseguramiento y diagnóstico de servicios de red organizados por unidad didáctica.

    [:lucide-arrow-right: Ver boletines](ejercicios/index.md)

-   :lucide-wrench:{ .lg .middle } **Manuales adicionales**

    ---

    Guías técnicas transversales de **Docker Compose para laboratorios de red**, **diagnóstico de DNS, TLS y correo** y **administración con `systemd` y `journalctl`**.

    [:lucide-arrow-right: Consultar manuales](recursos/manuales/index.md)

-   :lucide-book-marked:{ .lg .middle } **Bibliografía del módulo**

    ---

    Manuales y libros de referencia del módulo `0375` con fichas editoriales, ISBN y orientación docente.

    [:lucide-arrow-right: Ver bibliografía](recursos/bibliografia/index.md)

-   :lucide-library:{ .lg .middle } **Vídeos y recursos**

    ---

    Selección de vídeos por unidad, documentación oficial de referencia y herramientas de diagnóstico de red, TLS, DNS y correo electrónico.

    [:lucide-arrow-right: Abrir recursos](recursos/index.md)

</div>

## Mapa rápido de unidades

| Unidad | Título | Contenidos clave | Teoría | Práctica |
| :---: | :--- | :--- | :---: | :---: |
| **UD1** | Servicios de resolución de nombres (DNS) | BIND9, jerarquía DNS, zonas primarias/secundarias, AXFR/IXFR, DDNS, DNSSEC, DoT/DoH y `dig` | [Apuntes](temario/ud01/index.md) | [Boletín](ejercicios/ud01.md) |
| **UD2** | Servicios de configuración automática (DHCP) | Ciclo DORA, ISC Kea (`kea-dhcp4`/`kea-dhcp6`), pools, reservas MAC, opciones, Relay y SLAAC | [Apuntes](temario/ud02/index.md) | [Boletín](ejercicios/ud02.md) |
| **UD3** | Administración de servidores Web | HTTP/2 y HTTP/3, Nginx y Apache 2.4, módulos, VirtualHosts, autenticación, TLS/Let's Encrypt y logs | [Apuntes](temario/ud03/index.md) | [Boletín](ejercicios/ud03.md) |
| **UD4** | Servicios de transferencia de archivos | `vsftpd` con FTPS explícito, modo activo vs. pasivo, acceso anónimo, límites y OpenSSH SFTP `chroot` | [Apuntes](temario/ud04/index.md) | [Boletín](ejercicios/ud04.md) |
| **UD5** | Administración de correo electrónico | Postfix (SMTP/MSA), Dovecot (IMAPS), Roundcube, SPF/DKIM/DMARC, antispam y cifrado PGP/S-MIME | [Apuntes](temario/ud05/index.md) | [Boletín](ejercicios/ud05.md) |
| **UD6** | Mensajería instantánea, noticias y listas | Matrix/Synapse, XMPP/Prosody, clientes gráficos y CLI, sindicación RSS/Atom/NNTP y Mailman 3 | [Apuntes](temario/ud06/index.md) | [Boletín](ejercicios/ud06.md) |
| **UD7** | Servicios de audio y podcasting | Formatos/códecs (Opus, AAC, MP3, FLAC), Icecast2, Liquidsoap/FFmpeg, HTML5 audio y feeds RSS | [Apuntes](temario/ud07/index.md) | [Boletín](ejercicios/ud07.md) |
| **UD8** | Servicios de vídeo y videoconferencia | Códecs (AV1, H.264, HEVC), MediaMTX/Nginx-RTMP, FFmpeg, HLS/DASH, WebRTC y Jitsi Meet | [Apuntes](temario/ud08/index.md) | [Boletín](ejercicios/ud08.md) |

## Anuncios

!!! tip "Bienvenidos al curso 2026-2027"
    Espacio para avisos breves generales del módulo **Servicios de Red e Internet (2.º ASIR)**. Recuerda consultar **Aules** para fechas de entrega, criterios de pruebas y convocatorias específicas de tu grupo.

!!! note "Entorno reproducible con Linux y Docker Compose"
    Todos los servicios del módulo (BIND9, ISC Kea, Nginx/Apache, vsftpd/OpenSSH, Postfix/Dovecot, Matrix/Prosody/Mailman 3, Icecast2 y MediaMTX/FFmpeg) se trabajan sobre **Debian/Ubuntu Linux** y laboratorios reproducibles con **Docker Compose**, aplicando siempre cifrado TLS, principio de mínimo privilegio y verificación con herramientas de red (`dig`, `ss`, `tcpdump`, `openssl`, `curl`, `ffprobe`).
