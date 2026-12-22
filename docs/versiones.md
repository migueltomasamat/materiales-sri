---
hide:
  - navigation
---

# Historial de versiones

Los apuntes de **Servicios de Red e Internet (2.º ASIR)** siguen [**Versionado Semántico (`MAJOR.MINOR.PATCH`)**](https://semver.org/lang/es/) para facilitar el seguimiento de cambios entre cursos y revisiones:

| Segmento | Cuándo se incrementa | Ejemplo |
| :---: | :--- | :--- |
| **`MAJOR`** | Renovación de curso con cambio mayor de *stack* o reorganización profunda del temario | `1.0.0` → `2.0.0` |
| **`MINOR`** | Nuevas figuras interactivas, manuales, ejercicios, rúbricas, secciones o mejoras del portal | `1.0.0` → `1.1.0` |
| **`PATCH`** | Corrección de erratas, enlaces, ejemplos concretos o pequeños ajustes de estilo | `1.0.0` → `1.0.1` |

---

## `v1.0.0` *(22 de diciembre de 2026)*

Primera publicación estable y completa del portal público de apuntes con **Zensical** y **GitHub Pages**, redactado desde cero a partir del currículo oficial (RD 1629/2009 y Orden 36/2012 CV):

- **Guía didáctica y evaluación:** guía consolidada en una página, tabla interactiva filtrable con los **70 criterios de evaluación** (`RA1`–`RA8`), instrumentos de evaluación, bibliografía verificada con portadas SVG locales y **8 rúbricas detalladas de 5 niveles**.
- **Temario completo (`UD1`–`UD8`) y 8 boletines prácticos:**
  - **UD1:** resolución de nombres con **BIND9**, jerarquía DNS, zonas primarias/secundarias, registros SOA/NS/A/AAAA/MX/CNAME/TXT, transferencias AXFR/IXFR con TSIG, DDNS, **DNSSEC**, DoT/DoH y diagnóstico con `dig`.
  - **UD2:** configuración automática de red con **ISC Kea** (`kea-dhcp4` y `kea-dhcp6`), ciclo DORA, pools dinámicos, reservas estáticas por MAC, opciones DHCP, DHCP Relay y convivencia con SLAAC.
  - **UD3:** administración de servidores Web con **Nginx** y **Apache 2.4**, protocolos HTTP/2 y HTTP/3 (QUIC), módulos, *VirtualHosts*/*server blocks*, autenticación y control de acceso, certificados TLS/Let's Encrypt, monitorización y análisis de logs.
  - **UD4:** transferencia de archivos segura con **vsftpd (FTPS explícito)** y **OpenSSH SFTP con `ChrootDirectory`**, modo activo frente a pasivo tras cortafuegos/NAT, usuarios locales/virtuales, acceso anónimo limitado, cuotas y pruebas con clientes CLI, gráficos y navegador.
  - **UD5:** correo electrónico seguro con **Postfix** (SMTP/MSA), **Dovecot** (IMAPS/LMTP) y **Roundcube**, prevención de *open relay* y spam, **SPF, DKIM y DMARC**, firma digital y cifrado con **OpenPGP/S-MIME**.
  - **UD6:** mensajería instantánea federada (**Matrix/Synapse** y **XMPP/Prosody**) con clientes gráficos y de texto, sindicación de noticias (**RSS/Atom** y **NNTP**) y listas de distribución (**Mailman 3**).
  - **UD7:** distribución de audio en directo y bajo demanda con **Icecast2**, **Liquidsoap/FFmpeg**, códecs modernos (**Opus, AAC, MP3, FLAC**), reproductores cliente/HTML5 y **podcasting** mediante sindicación RSS.
  - **UD8:** distribución de vídeo con **MediaMTX / Nginx-RTMP** y **FFmpeg**, compresión (**AV1, H.264, HEVC**), streaming adaptativo **HLS/DASH**, baja latencia **WebRTC**, sindicación de vídeo y videoconferencia con **Jitsi Meet**.
- **16 figuras interactivas HTML autocontenidas** (2 por unidad didáctica) adaptadas a modo claro y oscuro, con controles explícitos y reproducción paso a paso.
- **Recursos completos:** manuales de laboratorio Docker para servicios de red, diagnóstico de DNS/TLS/correo y administración con `systemd`/`journalctl`, bibliografía comentada, vídeos explicativos, referencias y enlaces técnicos.
- **Exportación a PDF:** botón de impresión/PDF en el header con maquetación A4 limpia.

---

[:lucide-arrow-left: Volver al inicio](index.md) · [Etiquetas y releases en GitHub](https://github.com/migueltomasamat/materiales-sri/tags)
