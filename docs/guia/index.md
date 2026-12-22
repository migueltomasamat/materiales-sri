---
hide:
  - navigation
---

# Guía didáctica

## Presentación

El Módulo Profesional de **Servicios de Red e Internet (SRI)** capacita al alumnado del Ciclo Formativo de Grado Superior en **Administración de Sistemas Informáticos en Red (2.º ASIR)** para instalar, configurar, asegurar, monitorizar y documentar los servicios esenciales que sostienen las redes corporativas y los sistemas conectados a Internet.

El enfoque del módulo abarca desde los **servicios de infraestructura de red** (**DNS** con BIND9/DNSSEC y **DHCP** con ISC Kea), pasando por los **servicios básicos de Internet y acceso controlado a la información** (**servidores Web HTTP/2-HTTP/3** con Nginx y Apache 2.4, **transferencia segura de archivos** con FTPS/SFTP y **correo electrónico autenticado** con Postfix, Dovecot, SPF, DKIM y DMARC), hasta los **servicios colaborativos y multimedia modernos** (**mensajería instantánea federada**, listas de distribución, sindicación, **streaming de audio** con Icecast2 y **streaming de vídeo / videoconferencia WebRTC** con MediaMTX, FFmpeg y Jitsi).

Las competencias adquiridas se integran directamente con *Implantación de Aplicaciones Web*, *Seguridad y Alta Disponibilidad*, *Administración de Sistemas Operativos*, el **Proyecto de ASIR** y la **Formación en Centros de Trabajo (FCT)**.

## Características del módulo profesional

| Característica | Detalle |
| :--- | :--- |
| **Código oficial** | `0375` — Servicios de Red e Internet (8 créditos ECTS) |
| **Normativa de referencia** | Real Decreto 1629/2009 (estatal) · Orden 36/2012 (Comunitat Valenciana) |
| **Duración curricular** | 120 horas en el currículo de la Comunitat Valenciana |
| **Distribución semanal** | 6 sesiones semanales en 2.º curso (modalidad presencial) |
| **Unidades de competencia asociadas** | *UC0495_3* (Entorno Web), *UC0496_3* (Mensajería electrónica) y *UC0497_3* (Transferencia de archivos y multimedia) |

La superación del módulo profesional contribuye a la acreditación de las unidades de competencia **UC0495_3**, **UC0496_3** y **UC0497_3**, correspondientes a la cualificación profesional *Administración de servicios de Internet* (`IFCT0509`).

## Metodología y entregas

La metodología combina exposiciones técnicas breves con laboratorios reproducibles de administración de sistemas, aplicando en cada servicio el ciclo **diseño → despliegue → aseguramiento TLS/control de acceso → verificación con cliente y logs → documentación**:

- **Bloque de servicios de infraestructura (`UD1`–`UD2`):** despliegue de resolución de nombres con **BIND9** (zonas directas/inversas, transferencias AXFR/IXFR con TSIG, DDNS, DNSSEC y DoT/DoH) y asignación automática de red con **ISC Kea** (`kea-dhcp4`/`kea-dhcp6`, pools, reservas por MAC, opciones DHCP y SLAAC).
- **Bloque de servicios web, ficheros y correo (`UD3`–`UD5`):** administración de **Nginx** y **Apache 2.4** con HTTP/2-HTTP/3 y Let's Encrypt, transferencia cifrada mediante **vsftpd (FTPS)** y **OpenSSH SFTP (`ChrootDirectory`)**, y despliegue completo de correo electrónico con **Postfix + Dovecot + Roundcube** protegido con **SPF, DKIM, DMARC y OpenPGP/S-MIME**.
- **Bloque colaborativo y multimedia (`UD6`–`UD8`):** mensajería federada (**Matrix/Synapse** y **XMPP/Prosody**), sindicación de noticias (**RSS/Atom/NNTP**) y listas **Mailman 3**; distribución de audio y podcasting con **Icecast2 + Liquidsoap/FFmpeg**; y vídeo en directo, bajo demanda y videoconferencia con **MediaMTX, FFmpeg (HLS/DASH/WebRTC)** y **Jitsi Meet**.

!!! info "Gestión de entregas, plazos y avisos de grupo"
    - Las entregas evaluables, plazos concretos, horarios de tutorías y fechas de pruebas de cada grupo se gestionan a través de la plataforma **Aules**.
    - Todos los laboratorios reproducibles (`compose.yml`, ficheros de zona DNS, configuraciones de Kea/Nginx/Postfix y guías de verificación) se documentan en Markdown y se controlan con **Git** sin subir nunca claves privadas ni contraseñas reales.

## Contenidos del módulo profesional

| Unidad | Título | RA asociado | Peso del RA | Boletín |
| :---: | :--- | :---: | :---: | :---: |
| **UD1** | [Servicios de resolución de nombres (DNS)](../temario/ud01/index.md) | [RA1](resultados-aprendizaje/ra1.md) | 15 % | [Boletín UD1](../ejercicios/ud01.md) |
| **UD2** | [Servicios de configuración automática de red (DHCP)](../temario/ud02/index.md) | [RA2](resultados-aprendizaje/ra2.md) | 10 % | [Boletín UD2](../ejercicios/ud02.md) |
| **UD3** | [Administración de servidores Web (HTTP/HTTPS)](../temario/ud03/index.md) | [RA3](resultados-aprendizaje/ra3.md) | 15 % | [Boletín UD3](../ejercicios/ud03.md) |
| **UD4** | [Servicios de transferencia de archivos (FTPS/SFTP)](../temario/ud04/index.md) | [RA4](resultados-aprendizaje/ra4.md) | 12 % | [Boletín UD4](../ejercicios/ud04.md) |
| **UD5** | [Administración de servidores de correo electrónico](../temario/ud05/index.md) | [RA5](resultados-aprendizaje/ra5.md) | 16 % | [Boletín UD5](../ejercicios/ud05.md) |
| **UD6** | [Mensajería instantánea, noticias y listas de distribución](../temario/ud06/index.md) | [RA6](resultados-aprendizaje/ra6.md) | 12 % | [Boletín UD6](../ejercicios/ud06.md) |
| **UD7** | [Servicios de audio en streaming y podcasting](../temario/ud07/index.md) | [RA7](resultados-aprendizaje/ra7.md) | 10 % | [Boletín UD7](../ejercicios/ud07.md) |
| **UD8** | [Servicios de vídeo en streaming y videoconferencia](../temario/ud08/index.md) | [RA8](resultados-aprendizaje/ra8.md) | 10 % | [Boletín UD8](../ejercicios/ud08.md) |

## Contenidos mínimos

Para superar el módulo profesional, el alumnado deberá demostrar el dominio práctico de los siguientes contenidos mínimos (correspondientes al **Nivel 3 · Suficiente** de las [rúbricas de evaluación](resultados-aprendizaje/index.md)):

| Unidad / RA | Contenidos mínimos exigibles |
| :---: | :--- |
| **UD1 · [RA1](resultados-aprendizaje/ra1.md)** *(15 %)* | Configurar un servidor DNS **BIND9** caché/reenviador y autoritativo con zonas directa e inversa (`SOA`, `NS`, `A`, `AAAA`, `MX`, `CNAME`, `PTR`, `TXT`), transferencia de zona a secundario, actualización DDNS básica, verificación con `dig` y documentación del servicio. |
| **UD2 · [RA2](resultados-aprendizaje/ra2.md)** *(10 %)* | Describir el ciclo **DORA**, desplegar **ISC Kea** (`kea-dhcp4`) para asignar configuración básica de red, configurar pools dinámicos, reservas estáticas por dirección MAC y opciones adicionales (puerta de enlace, DNS, dominio), verificando concesiones en clientes reales. |
| **UD3 · [RA3](resultados-aprendizaje/ra3.md)** *(15 %)* | Instalar y configurar **Nginx** y **Apache 2.4** con módulos, sitios virtuales (*VirtualHosts* / *server blocks*), autenticación y control de acceso, **certificados digitales TLS/HTTPS**, redirección segura, monitorización básica y análisis de registros de acceso y error. |
| **UD4 · [RA4](resultados-aprendizaje/ra4.md)** *(12 %)* | Instalar y asegurar servicios de transferencia de archivos (**vsftpd** con FTPS explícito y **OpenSSH SFTP** con `ChrootDirectory`), gestionar usuarios, acceso anónimo restringido, límites, modos activo/pasivo tras cortafuegos y verificación desde CLI, clientes gráficos y navegador. |
| **UD5 · [RA5](resultados-aprendizaje/ra5.md)** *(16 %)* | Desplegar **Postfix** (SMTP/MSA) y **Dovecot** (IMAPS) con cuentas de usuario y cliente web/escritorio (**Roundcube**/Thunderbird), evitar *open relay*, configurar **STARTTLS/IMAPS**, registros **SPF/DKIM/DMARC** y comprobar firma digital y cifrado de mensajes. |
| **UD6 · [RA6](resultados-aprendizaje/ra6.md)** *(12 %)* | Instalar y configurar un servidor de mensajería instantánea (**Matrix/Synapse** o **XMPP/Prosody**), probar clientes gráficos y en modo texto, desplegar un servicio de noticias/sindicación y una lista de distribución (**Mailman 3**) diferenciando tipos y permisos de acceso. |
| **UD7 · [RA7](resultados-aprendizaje/ra7.md)** *(10 %)* | Distinguir formatos y códecs de audio digital (**Opus, AAC, MP3, FLAC**), desplegar **Icecast2** alimentado por **Liquidsoap/FFmpeg**, reproducir el flujo desde clientes y navegador HTML5, y publicar un feed RSS de **podcasting** válido. |
| **UD8 · [RA8](resultados-aprendizaje/ra8.md)** *(10 %)* | Identificar códecs y contenedores de vídeo (**AV1, H.264, HEVC**), desplegar un servidor de streaming (**MediaMTX** + **FFmpeg**) sirviendo **HLS/WebRTC**, publicar sindicación de vídeo y desplegar/probar una solución de **videoconferencia** desde aplicación y navegador. |

## Bibliografía recomendada

Pulsa en la portada o el título de cada libro para consultar su ficha completa (también disponible desde [Recursos → Bibliografía](../recursos/bibliografia/index.md)).

| Portada | Título | Autor/es | Editorial | Año | ISBN |
| :---: | :--- | :--- | :--- | :---: | :--- |
| [![Portada Servicios de red e internet (Paraninfo 2025)](../assets/bibliografia/villarrubia-2025.svg){ .book-cover-thumb }](../recursos/bibliografia/villarrubia-2025.md) | [**Servicios de red e internet**](../recursos/bibliografia/villarrubia-2025.md) | Carlos Villarrubia Martín y Enrique Adrián Villarrubia Martín | Ediciones Paraninfo | 2025 | `978-84-283-6542-0` |
| [![Portada Servicios de red e Internet (Síntesis 2020)](../assets/bibliografia/montero-2020.svg){ .book-cover-thumb }](../recursos/bibliografia/montero-2020.md) | [**Servicios de red e Internet**](../recursos/bibliografia/montero-2020.md) | Rafael Jesús Montero González | Editorial Síntesis | 2020 | `978-84-9171-444-6` |
| [![Portada Servicios de red e Internet 2.ª ed. (Garceta 2015)](../assets/bibliografia/garcia-2015.svg){ .book-cover-thumb }](../recursos/bibliografia/garcia-2015.md) | [**Servicios de red e Internet (2.ª edición)**](../recursos/bibliografia/garcia-2015.md) | Álvaro García Sánchez, Álvaro González Sotillo, Luis Enamorado Sarmiento y Javier Sanz Rodríguez | Garceta Grupo Editorial | 2015 | `978-84-16228-32-4` |
| [![Portada Servicios de Red e Internet - Grado Superior (RA-MA 2011)](../assets/bibliografia/molina-2011.svg){ .book-cover-thumb }](../recursos/bibliografia/molina-2011.md) | [**Servicios de Red e Internet (Grado Superior)**](../recursos/bibliografia/molina-2011.md) | Francisco José Molina Robles, Eduardo Polo Ortega y Laura Raya González | RA-MA Editorial | 2011 | `978-84-9964-090-7` |

## Evaluación

### Resultados de aprendizaje

A continuación se recogen los **8 resultados de aprendizaje** oficiales del módulo (`RD 1629/2009`) y su peso orientativo en la calificación global. Pulsa en cualquier **RA** para abrir su ficha completa con criterios y rúbrica, o consulta el [resumen de resultados de aprendizaje](resultados-aprendizaje/index.md).

| RA | Resultado de aprendizaje | Unidad | Peso en el módulo |
| :---: | :--- | :---: | :---: |
| [**RA1**](resultados-aprendizaje/ra1.md) | [Administra servicios de resolución de nombres, analizándolos y garantizando la seguridad del servicio.](resultados-aprendizaje/ra1.md) | [UD1](../temario/ud01/index.md) | **15 %** |
| [**RA2**](resultados-aprendizaje/ra2.md) | [Administra servicios de configuración automática, identificándolos y verificando la correcta asignación de los parámetros.](resultados-aprendizaje/ra2.md) | [UD2](../temario/ud02/index.md) | **10 %** |
| [**RA3**](resultados-aprendizaje/ra3.md) | [Administra servidores Web aplicando criterios de configuración y asegurando el funcionamiento del servicio.](resultados-aprendizaje/ra3.md) | [UD3](../temario/ud03/index.md) | **15 %** |
| [**RA4**](resultados-aprendizaje/ra4.md) | [Administra servicios de transferencia de archivos asegurando y limitando el acceso a la información.](resultados-aprendizaje/ra4.md) | [UD4](../temario/ud04/index.md) | **12 %** |
| [**RA5**](resultados-aprendizaje/ra5.md) | [Administra servidores de correo electrónico, aplicando criterios de configuración y garantizando la seguridad del servicio.](resultados-aprendizaje/ra5.md) | [UD5](../temario/ud05/index.md) | **16 %** |
| [**RA6**](resultados-aprendizaje/ra6.md) | [Administra servicios de mensajería instantánea, noticias y listas de distribución, verificando y asegurando el acceso de los usuarios.](resultados-aprendizaje/ra6.md) | [UD6](../temario/ud06/index.md) | **12 %** |
| [**RA7**](resultados-aprendizaje/ra7.md) | [Administra servicios de audio identificando las necesidades de distribución y adaptando los formatos.](resultados-aprendizaje/ra7.md) | [UD7](../temario/ud07/index.md) | **10 %** |
| [**RA8**](resultados-aprendizaje/ra8.md) | [Administra servicios de vídeo identificando las necesidades de distribución y adaptando los formatos.](resultados-aprendizaje/ra8.md) | [UD8](../temario/ud08/index.md) | **10 %** |
| **Total** | **8 resultados de aprendizaje** | **8 UDs** | **100 %** |

### Criterios de evaluación

Utiliza el filtro por **RA** o el buscador para consultar los **70 criterios de evaluación** oficiales del módulo junto con su peso dentro del resultado de aprendizaje y su peso global.

<div class="ce-filter-widget" data-ce-filter-widget>
  <div class="ce-filter-controls">
    <div class="ce-filter-pills" role="group" aria-label="Filtrar criterios por Resultado de Aprendizaje">
      <button type="button" class="ce-pill is-active" data-ra="ALL" aria-pressed="true">Todos (70)</button>
      <button type="button" class="ce-pill" data-ra="RA1" aria-pressed="false">RA1 (15 %)</button>
      <button type="button" class="ce-pill" data-ra="RA2" aria-pressed="false">RA2 (10 %)</button>
      <button type="button" class="ce-pill" data-ra="RA3" aria-pressed="false">RA3 (15 %)</button>
      <button type="button" class="ce-pill" data-ra="RA4" aria-pressed="false">RA4 (12 %)</button>
      <button type="button" class="ce-pill" data-ra="RA5" aria-pressed="false">RA5 (16 %)</button>
      <button type="button" class="ce-pill" data-ra="RA6" aria-pressed="false">RA6 (12 %)</button>
      <button type="button" class="ce-pill" data-ra="RA7" aria-pressed="false">RA7 (10 %)</button>
      <button type="button" class="ce-pill" data-ra="RA8" aria-pressed="false">RA8 (10 %)</button>
    </div>
    <div class="ce-filter-row">
      <input type="search" class="ce-search-input" placeholder="Buscar por código (ej. CE5d) o palabra clave..." aria-label="Buscar criterio de evaluación" />
      <div class="ce-summary" aria-live="polite">
        <span class="ce-badge">Criterios: <strong data-ce-count>70</strong></span>
        <span class="ce-badge">Peso en RA: <strong data-ce-ra-sum>—</strong></span>
        <span class="ce-badge">Peso global: <strong data-ce-global-sum>100,00 %</strong></span>
      </div>
    </div>
  </div>
  <div class="ce-ra-banner" hidden></div>
  <div class="ce-table-wrap">
    <table class="ce-table">
      <thead>
        <tr>
          <th>RA</th>
          <th>Código</th>
          <th>Criterio de evaluación</th>
          <th class="num">Peso en RA</th>
          <th class="num">Peso global</th>
        </tr>
      </thead>
      <tbody>
        <tr data-ra="RA1" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1a</td><td>Se han identificado y descrito escenarios en los que surge la necesidad de un servicio de resolución de nombres.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1b</td><td>Se han clasificado los principales mecanismos de resolución de nombres.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1c</td><td>Se ha descrito la estructura, nomenclatura y funcionalidad de los sistemas de nombres jerárquicos.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1d</td><td>Se han instalado y configurado servicios jerárquicos de resolución de nombres.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="10.00" data-peso-global="1.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1e</td><td>Se ha preparado el servicio para reenviar consultas de recursos externos a otro servidor de nombres.</td><td class="num">10 %</td><td class="num">1,50 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="10.00" data-peso-global="1.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1f</td><td>Se ha preparado el servicio para almacenar y distribuir las respuestas procedentes de otros servidores.</td><td class="num">10 %</td><td class="num">1,50 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1g</td><td>Se han añadido registros de nombres correspondientes a una zona nueva, con opciones relativas a servidores de correo y alias.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="10.00" data-peso-global="1.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1h</td><td>Se han implementado soluciones de servidores de nombres en direcciones «ip» dinámicas.</td><td class="num">10 %</td><td class="num">1,50 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1i</td><td>Se han realizado transferencias de zona entre dos o más servidores.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1j</td><td>Se han documentado los procedimientos de instalación y configuración.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2a</td><td>Se han reconocido los mecanismos automatizados de configuración de los parámetros de red y las ventajas que proporcionan.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2b</td><td>Se han ilustrado los procedimientos y pautas que intervienen en una solicitud de configuración de los parámetros de red.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="16.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2c</td><td>Se han instalado servidores de configuración de los parámetros de red.</td><td class="num">16 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="18.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2d</td><td>Se ha preparado el servicio para asignar la configuración básica a los equipos de una red local.</td><td class="num">18 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="18.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2e</td><td>Se han configurado asignaciones estáticas y dinámicas.</td><td class="num">18 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="14.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2f</td><td>Se han integrado en el servicio opciones adicionales de configuración.</td><td class="num">14 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2g</td><td>Se han documentado los procedimientos realizados.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3a</td><td>Se han descrito los fundamentos y protocolos en los que se basa el funcionamiento de un servidor Web.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3b</td><td>Se han instalado y configurado servidores Web.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="10.00" data-peso-global="1.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3c</td><td>Se ha ampliado la funcionalidad del servidor mediante la activación y configuración de módulos.</td><td class="num">10 %</td><td class="num">1,50 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3d</td><td>Se han creado y configurado sitios virtuales.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="10.00" data-peso-global="1.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3e</td><td>Se han configurado los mecanismos de autenticación y control de acceso del servidor.</td><td class="num">10 %</td><td class="num">1,50 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3f</td><td>Se han obtenido e instalado certificados digitales.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3g</td><td>Se han establecido mecanismos para asegurar las comunicaciones entre el cliente y el servidor.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3h</td><td>Se han realizado pruebas de monitorización del servicio.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3i</td><td>Se han analizado los registros del servicio para la elaboración de estadísticas y la resolución de incidencias.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3j</td><td>Se ha elaborado documentación relativa a la instalación, configuración y recomendaciones de uso del servicio.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4a</td><td>Se ha establecido la utilidad y modo de operación del servicio de transferencia de archivos.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="15.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4b</td><td>Se han instalado y configurado servidores de transferencia de archivos.</td><td class="num">15 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="15.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4c</td><td>Se han creado usuarios y grupos para acceso remoto al servidor.</td><td class="num">15 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4d</td><td>Se ha configurado el acceso anónimo.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="15.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4e</td><td>Se han establecido límites en los distintos modos de acceso.</td><td class="num">15 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4f</td><td>Se ha comprobado el acceso al servidor, tanto en modo activo como en modo pasivo.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4g</td><td>Se han realizado pruebas con clientes en línea de comandos y con clientes en modo gráfico.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="5.00" data-peso-global="0.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4h</td><td>Se ha utilizado el navegador como cliente del servicio de transferencia de archivos.</td><td class="num">5 %</td><td class="num">0,60 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4i</td><td>Se ha elaborado documentación relativa a la instalación, configuración y recomendaciones de uso del servicio.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5a</td><td>Se han descrito los diferentes protocolos que intervienen en el envío y recogida del correo electrónico.</td><td class="num">10 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="15.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5b</td><td>Se ha instalado y configurado un servidor de correo electrónico.</td><td class="num">15 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5c</td><td>Se han creado cuentas de usuario y verificado el acceso de las mismas.</td><td class="num">10 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="15.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5d</td><td>Se han establecido y aplicado métodos para impedir usos indebidos del servidor de correo electrónico.</td><td class="num">15 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5e</td><td>Se han instalado servicios para permitir la recogida remota del correo existente en los buzones de usuario.</td><td class="num">10 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5f</td><td>Se han usado clientes de correo electrónico para enviar y recibir correo desde las cuentas creadas en el servidor.</td><td class="num">10 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5g</td><td>Se han utilizado la firma digital y el correo cifrado.</td><td class="num">10 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="12.00" data-peso-global="1.92"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5h</td><td>Se ha configurado el servidor de correo como un servicio seguro.</td><td class="num">12 %</td><td class="num">1,92 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="8.00" data-peso-global="1.28"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5i</td><td>Se ha elaborado documentación relativa a la instalación, configuración y recomendaciones de uso del servicio.</td><td class="num">8 %</td><td class="num">1,28 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6a</td><td>Se han descrito los servicios de mensajería instantánea, noticias y listas de distribución.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="15.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6b</td><td>Se ha instalado y configurado el servicio de mensajería instantánea.</td><td class="num">15 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6c</td><td>Se han utilizado clientes gráficos y de texto de mensajería instantánea.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="15.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6d</td><td>Se ha instalado y configurado el servicio de noticias.</td><td class="num">15 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="15.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6e</td><td>Se ha instalado y configurado el servicio de listas de distribución.</td><td class="num">15 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6f</td><td>Se han determinado el tipo de lista y los modos de acceso permitidos.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="15.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6g</td><td>Se han creado cuentas de usuario y verificado el acceso a los servicios de mensajería instantánea, noticias y listas de distribución.</td><td class="num">15 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="10.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6h</td><td>Se ha elaborado documentación relativa a la instalación, configuración y recomendaciones de uso de los servicios de mensajería instantánea, noticias y listas de distribución.</td><td class="num">10 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7a</td><td>Se ha descrito la funcionalidad del servicio de audio.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="18.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7b</td><td>Se ha instalado y configurado un servidor de distribución de audio.</td><td class="num">18 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7c</td><td>Se ha instalado y configurado el cliente para el acceso al servidor de audio.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="14.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7d</td><td>Se han reconocido y utilizado formatos de audio digital.</td><td class="num">14 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7e</td><td>Se han utilizado herramientas de reproducción de audio en el cliente.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7f</td><td>Se han utilizado servicios de audio a través del navegador.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7g</td><td>Se han utilizado técnicas de sindicación y suscripción de audio.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7h</td><td>Se ha elaborado documentación relativa a la instalación y administración del servidor de audio.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="8.00" data-peso-global="0.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8a</td><td>Se ha descrito la funcionalidad del servicio de vídeo.</td><td class="num">8 %</td><td class="num">0,80 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="16.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8b</td><td>Se ha instalado y configurado un servidor de vídeo.</td><td class="num">16 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8c</td><td>Se ha configurado el cliente para el acceso al servidor de vídeo.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8d</td><td>Se han reconocido y utilizado formatos de compresión de vídeo digital.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8e</td><td>Se han utilizado técnicas de sindicación y suscripción de vídeo.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8f</td><td>Se han descrito las características y protocolos utilizados en el servicio de videoconferencia.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8g</td><td>Se han instalado y configurado herramientas gráficas para realizar videoconferencia.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8h</td><td>Se han utilizado herramientas gráficas y navegadores para realizar videoconferencias.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA8" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra8/">RA8</a></td><td class="ce-code">CE8i</td><td>Se ha elaborado documentación relativa a la instalación y administración del servidor de vídeo y del servicio de videoconferencia.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr class="ce-empty-row" hidden>
          <td colspan="5">No hay criterios de evaluación que coincidan con el filtro seleccionado.</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">Total visible</td>
          <td class="num" data-ce-foot-ra>—</td>
          <td class="num" data-ce-foot-global>100,00 %</td>
        </tr>
      </tfoot>
    </table>
  </div>
</div>

### Instrumentos de evaluación

| Instrumento | Descripción | Ficha |
| :--- | :--- | :---: |
| [**Pruebas objetivas**](instrumentos/pruebas-objetivas.md) | Exámenes teóricos y prácticos individuales sobre despliegue, diagnóstico y aseguramiento de servicios de red | [Ver detalle](instrumentos/pruebas-objetivas.md) |
| [**Actividades entregables**](instrumentos/actividades-entregables.md) | Boletines prácticos, configuraciones Linux/Docker, capturas de verificación y documentación entregada en Aules o GitHub | [Ver detalle](instrumentos/actividades-entregables.md) |
| [**Observación directa**](instrumentos/observacion-directa.md) | Seguimiento diario en laboratorio del trabajo técnico, resolución de incidencias en red y buenas prácticas de administración | [Ver detalle](instrumentos/observacion-directa.md) |
| [**Exposiciones y defensa**](instrumentos/exposiciones.md) | Demostración en vivo y defensa técnica de infraestructuras de servicios de red, seguridad y pruebas cliente-servidor | [Ver detalle](instrumentos/exposiciones.md) |

## Contacto del profesor

| Campo | Información |
| :--- | :--- |
| **Docente** | Miguel Ángel Tomás Amat |
| **Centro** | IES Poeta Paco Mollà (Petrer) |
| **Correo electrónico** | `migueltomas.informatica@iespacomolla.es` |
| **GitHub** | [github.com/migueltomasamat](https://github.com/migueltomasamat) |
| **Tutorías y avisos de grupo** | Consultar horarios y convocatorias actualizadas en **Aules** |
