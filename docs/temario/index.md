---
hide:
  - navigation
---

# Temario

Unidades didácticas completas del módulo **Servicios de Red e Internet (`0375` · 2.º ASIR)**. Cada unidad se presenta consolidada en una sola página con fundamentos actualizados, configuraciones reproducibles en Debian/Ubuntu y Docker Compose, figuras interactivas autocontenidas y enlaces directos a su boletín de prácticas.

| Unidad | Título | RA asociado | Contenidos principales | Teoría | Boletín |
| :---: | :--- | :---: | :--- | :---: | :---: |
| **UD1** | Servicios de resolución de nombres (DNS) | `RA1` *(15 %)* | Escenarios y mecanismos, jerarquía DNS, BIND9, caché y forwarders, zonas directa/inversa, AXFR/IXFR + TSIG, DDNS, DNSSEC y DoT/DoH | [Abrir UD1](ud01/index.md) | [Boletín UD1](../ejercicios/ud01.md) |
| **UD2** | Servicios de configuración automática de red (DHCP) | `RA2` *(10 %)* | Ciclo DORA, ISC Kea (`kea-dhcp4` y `kea-dhcp6`), pools dinámicos, reservas estáticas MAC, opciones DHCP, DHCP Relay y convivencia con SLAAC | [Abrir UD2](ud02/index.md) | [Boletín UD2](../ejercicios/ud02.md) |
| **UD3** | Administración de servidores Web (HTTP/HTTPS) | `RA3` *(15 %)* | HTTP/1.1, HTTP/2 y HTTP/3 (QUIC), Nginx y Apache 2.4, módulos, VirtualHosts, autenticación y control de acceso, TLS/Let's Encrypt, monitorización y logs | [Abrir UD3](ud03/index.md) | [Boletín UD3](../ejercicios/ud03.md) |
| **UD4** | Servicios de transferencia de archivos (FTPS/SFTP) | `RA4` *(12 %)* | Canales control/datos, modo activo vs. pasivo, `vsftpd` con FTPS explícito, usuarios/grupos, anónimo, límites, OpenSSH SFTP `chroot` y clientes | [Abrir UD4](ud04/index.md) | [Boletín UD4](../ejercicios/ud04.md) |
| **UD5** | Administración de servidores de correo electrónico | `RA5` *(16 %)* | MUA/MSA/MTA/MDA, Postfix, Dovecot (IMAPS/LMTP), Roundcube, bloqueo de *open relay*, SPF/DKIM/DMARC, STARTTLS y cifrado/firma PGP y S-MIME | [Abrir UD5](ud05/index.md) | [Boletín UD5](../ejercicios/ud05.md) |
| **UD6** | Mensajería instantánea, noticias y listas de distribución | `RA6` *(12 %)* | Matrix/Synapse y XMPP/Prosody, clientes gráficos y CLI, sindicación de noticias (RSS/Atom/FreshRSS y NNTP) y listas de distribución con Mailman 3 | [Abrir UD6](ud06/index.md) | [Boletín UD6](../ejercicios/ud06.md) |
| **UD7** | Servicios de audio en streaming y podcasting | `RA7` *(10 %)* | Códecs de audio (Opus, AAC, MP3, FLAC), Icecast2, Liquidsoap/FFmpeg, reproductores cliente y HTML5 `<audio>`, sindicación RSS de podcasts | [Abrir UD7](ud07/index.md) | [Boletín UD7](../ejercicios/ud07.md) |
| **UD8** | Servicios de vídeo en streaming y videoconferencia | `RA8` *(10 %)* | Códecs de vídeo (AV1, H.264, HEVC), MediaMTX/Nginx-RTMP + FFmpeg, HLS/DASH, WebRTC, sindicación de vídeo y videoconferencia (SIP/WebRTC/Jitsi Meet) | [Abrir UD8](ud08/index.md) | [Boletín UD8](../ejercicios/ud08.md) |
