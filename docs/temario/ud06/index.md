---
hide:
  - navigation
---

# UD6. Mensajería instantánea, noticias y listas de distribución

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA6. Administra servicios de mensajería instantánea, noticias y listas de distribución, verificando y asegurando el acceso de los usuarios.](../../guia/resultados-aprendizaje/ra6.md) |
| **Peso en el módulo** | **12 %** (`CE6a`–`CE6h`) |
| **Temas clave** | Mensajería federada Matrix (Synapse) y XMPP (Prosody), cifrado E2EE, clientes gráficos y CLI, sindicación RSS/Atom (FreshRSS) y NNTP, listas de distribución con GNU Mailman 3 y políticas de moderación |
| **Boletín práctico** | [Boletín UD6 — Actividades y casos prácticos](../../ejercicios/ud06.md) |

---

## 1. Ecosistema de servicios colaborativos en red

Además del correo electrónico asíncrono, las organizaciones necesitan herramientas diferenciadas para comunicación en tiempo real, difusión estructurada de noticias y debates grupales:

| Servicio | Modelo de comunicación | Protocolos y estándares vigentes | Software de servidor libre |
| :--- | :--- | :--- | :--- |
| **Mensajería instantánea** | Síncrona en tiempo real (1:1 y salas), presencia, archivos y E2EE | **Matrix** (HTTPS/JSON federado + Olm/Megolm), **XMPP** (RFC 6120 + OMEMO), IRC | **Synapse** / Dendrite (Matrix), **Prosody** / ejabberd (XMPP) |
| **Noticias y sindicación** | Publicación 1→N y suscripción Pull en lectores o grupos temáticos | **RSS 2.0 / Atom** sobre HTTPS, **NNTP** (`119`/`563`) | **FreshRSS**, Tiny Tiny RSS, **INN2** / `leafnode` (NNTP) |
| **Listas de distribución** | Difusión y debate N→N apoyado sobre correo electrónico y archivo web | SMTP + cabeceras RFC 2369 (`List-Id`, `List-Unsubscribe`) | **GNU Mailman 3** (Core + Postorius + HyperKitty), Sympa |

---

## 2. Mensajería instantánea federada: Matrix (Synapse) y XMPP (Prosody)

Frente a plataformas propietarias cerradas, los protocolos abiertos **Matrix** y **XMPP** permiten a cada centro o empresa alojar su propio servidor conservando la **soberanía del dato**, el control de usuarios y la posibilidad de **federar** salas con otras organizaciones bajo cifrado extremo a extremo.

<iframe class="anatomy-embed" src="../../assets/ud06/federacion-matrix-xmpp.html" loading="lazy"></iframe>

### 2.1. Despliegue de Matrix Synapse con Docker Compose

```yaml
services:
  synapse:
    image: matrixdotorg/synapse:latest
    container_name: sri-synapse
    restart: unless-stopped
    volumes:
      - ./synapse-data:/data
    environment:
      SYNAPSE_SERVER_NAME: chat.asir.local
      SYNAPSE_REPORT_STATS: "no"
    ports:
      - "127.0.0.1:8008:8008"
```

Inicializa la configuración (`homeserver.yaml`) con registro público deshabilitado (`enable_registration: false`) y crea cuentas desde consola:

```bash
docker compose run --rm synapse generate
docker compose up -d
docker exec -it sri-synapse register_new_matrix_user -c /data/homeserver.yaml http://localhost:8008
```

Publica `chat.asir.local` detrás de **Nginx con HTTPS (`443`)** haciendo `proxy_pass http://127.0.0.1:8008;` y sirviendo `/_matrix` y `/.well-known/matrix/client`.

### 2.2. Alternativa ligera y clásica: XMPP con Prosody

**Prosody** consume pocos megabytes de RAM y permite configurar cuentas XMPP (`alumna1@chat.asir.local`) con TLS obligatorio y salas multiusuario (MUC) en `/etc/prosody/prosody.cfg.lua`:

```lua
admins = { "admin@chat.asir.local" }
allow_registration = false
c2s_require_encryption = true
s2s_require_encryption = true

VirtualHost "chat.asir.local"
    ssl = {
        key = "/etc/prosody/certs/chat.asir.local.key";
        certificate = "/etc/prosody/certs/chat.asir.local.crt";
    }

Component "salas.chat.asir.local" "muc"
    name = "Salas de 2.o ASIR"
```

```bash
sudo prosodyctl check config
sudo prosodyctl adduser alumna1@chat.asir.local
sudo prosodyctl adduser alumno2@chat.asir.local
sudo systemctl reload prosody
```

### 2.3. Clientes gráficos y en modo texto (CLI)

- **Para Matrix:** cliente gráfico **Element** (web/escritorio/móvil) y cliente en modo texto **`gomuks`** (o `iamb` en terminal con navegación tipo Vim).
- **Para XMPP:** clientes gráficos **Gajim** o **Dino** (con soporte nativo OMEMO) y cliente en modo texto **`profanity`** (`profanity` + `/connect alumna1@chat.asir.local`).

---

## 3. Servicios de noticias: sindicación RSS/Atom y protocolo NNTP

Los antiguos grupos de noticias **Usenet (NNTP, TCP `119`/NNTPS `563`)** introdujeron el modelo de suscripción a canales temáticos jerárquicos (`asir.anuncios`, `asir.redes`). En la web moderna, el papel de distribución y seguimiento de noticias lo lidera la **sindicación mediante RSS 2.0 y Atom** sobre HTTPS, gestionada con agregadores autoalojados como **FreshRSS** o lectores de consola como **`newsboat`**.

### Publicación de un canal corporativo RSS 2.0 (`/var/www/portal/html/noticias.xml`)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Avisos de Sistemas · 2.o ASIR</title>
    <link>https://portal.asir.local/</link>
    <description>Boletin tecnico de mantenimiento y servicios de red.</description>
    <language>es-ES</language>
    <atom:link href="https://portal.asir.local/noticias.xml" rel="self" type="application/rss+xml" />
    <item>
      <title>Ventana de mantenimiento DNSSEC en ns1.asir.local</title>
      <link>https://portal.asir.local/avisos/dnssec-2026</link>
      <guid isPermaLink="true">https://portal.asir.local/avisos/dnssec-2026</guid>
      <pubDate>Tue, 22 Dec 2026 09:00:00 +0100</pubDate>
      <description>Se activara inline-signing en la zona asir.local sin corte de servicio.</description>
    </item>
  </channel>
</rss>
```

### Despliegue de servidor agregador de noticias FreshRSS (o NNTP local con `leafnode`)

```yaml
services:
  freshrss:
    image: freshrss/freshrss:latest
    container_name: sri-freshrss
    restart: unless-stopped
    ports:
      - "127.0.0.1:8085:80"
    environment:
      TZ: Europe/Madrid
      CRON_MIN: "*/15"
    volumes:
      - freshrss_data:/var/www/FreshRSS/data
volumes:
  freshrss_data:
```

Si en un escenario clásico se requiere un servidor **NNTP** en red local, puede instalarse **`leafnode`** o **`inn2`** definiendo grupos locales (`local.asir.anuncios`) y consultándolos desde **Thunderbird** (cuenta de grupos de noticias) o el cliente CLI `tin`/`slrn`.

---

## 4. Listas de distribución con GNU Mailman 3

Una **lista de distribución** permite enviar un mensaje a una única dirección de correo (p. ej. `avisos@listas.asir.local`) para que el gestor lo valide, aplique políticas de moderación, lo archive y lo redistribuya a todos los suscriptores autorizados.

<iframe class="anatomy-embed" src="../../assets/ud06/flujo-listas-mailman-rss.html" loading="lazy"></iframe>

### Arquitectura de GNU Mailman 3

- **Mailman Core:** motor principal conectado con **Postfix** (LMTP para entrada y SMTP para salida) que expone una API REST interna.
- **Postorius:** panel web de administración de listas, suscriptores, plantillas y cola de moderación.
- **HyperKitty:** archivo histórico web consultable y con búsqueda de los hilos de cada lista.

### Tipos de listas y modos de acceso

| Tipo de lista | Política de suscripción | Quién puede publicar | Caso de uso habitual |
| :--- | :--- | :--- | :--- |
| **Lista abierta / debate** | Abierta o con confirmación por correo (`confirm`) | Miembros suscritos | Comunidades técnicas, foros de soporte interno |
| **Lista moderada** | Aprobación del moderador (`confirm_then_moderate`) | Mensajes retenidos hasta revisión manual | Listas departamentales, anuncios interdepartamentales |
| **Lista de solo anuncio** | Cerrada o gestionada por administración | Únicamente propietarios/moderadores | Boletines oficiales de incidencias o alertas de seguridad |

!!! tip "Compatibilidad con DMARC en listas de correo"
    Al reenviar un mensaje de un miembro a toda la lista añadiendo prefijos `[ASIR]` o pies de página, la firma DKIM original puede invalidarse. En **Mailman 3** activa `dmarc_mitigate_action = munge_from` para reescribir la cabecera `From:` usando el dominio de la lista y preservar la entrega limpia.

---

## 5. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Comparativa de mensajería federada, noticias y listas de distribución | `CE6a` | [Ir a Act. 1](../../ejercicios/ud06.md#act-1-descripcion-servicios-colaborativos) |
| **Act. 2** | Despliegue de mensajería instantánea (Matrix/Synapse o XMPP/Prosody) y clientes gráficos/CLI | `CE6b`, `CE6c`, `CE6g` | [Ir a Act. 2](../../ejercicios/ud06.md#act-2-mensajeria-servidor-clientes) |
| **Act. 3** | Servicio de noticias: feed RSS/Atom corporativo + agregador FreshRSS/NNTP | `CE6d`, `CE6g` | [Ir a Act. 3](../../ejercicios/ud06.md#act-3-servicio-noticias-rss-nntp) |
| **Act. 4** | Instalación de GNU Mailman 3 y diseño de tipos de lista y acceso | `CE6e`, `CE6f`, `CE6g` | [Ir a Act. 4](../../ejercicios/ud06.md#act-4-listas-mailman3-moderacion) |
| **Act. 5** | Documentación integral de despliegue y uso responsable | `CE6h` | [Ir a Act. 5](../../ejercicios/ud06.md#act-5-documentacion-colaborativos) |

---

## 6. Recursos y lecturas complementarias

- [Matrix Synapse — Documentación oficial de administración](https://element-hq.github.io/synapse/latest/)
- [Prosody IM — Guía de instalación y módulos XMPP](https://prosody.im/doc)
- [GNU Mailman 3 — Documentación oficial (Core, Postorius y HyperKitty)](https://docs.mailman3.org/)
- [FreshRSS — Documentación de despliegue con Docker](https://freshrss.github.io/FreshRSS/en/)
- [W3C Feed Validation Service](https://validator.w3.org/feed/)
