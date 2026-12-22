---
hide:
  - navigation
---

# UD3. Administración de servidores Web (HTTP/HTTPS)

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA3. Administra servidores Web aplicando criterios de configuración y asegurando el funcionamiento del servicio.](../../guia/resultados-aprendizaje/ra3.md) |
| **Peso en el módulo** | **15 %** (`CE3a`–`CE3j`) |
| **Temas clave** | Protocolos HTTP/1.1, HTTP/2 y HTTP/3 (QUIC), Nginx y Apache 2.4, módulos, sitios virtuales, autenticación y ACL, TLS 1.3 / Let's Encrypt, endurecimiento, monitorización y análisis de logs |
| **Boletín práctico** | [Boletín UD3 — Actividades y casos prácticos](../../ejercicios/ud03.md) |

---

## 1. Fundamentos y evolución del protocolo HTTP

Un **servidor Web** recibe solicitudes **HTTP/HTTPS** desde clientes (navegadores, APIs, `curl`) y devuelve recursos estáticos (HTML, CSS, imágenes, vídeo) o respuestas generadas dinámicamente actuando como pasarela o **proxy inverso** hacia aplicaciones *backend*.

### Evolución de HTTP/1.1 a HTTP/2 y HTTP/3

| Versión | Transporte | Características clave | Impacto en administración |
| :---: | :---: | :--- | :--- |
| **HTTP/1.1** | TCP (`80`/`443`) | Mensajes en texto plano, *keep-alive*, bloqueo de cabecera (*Head-of-Line*) | Base de compatibilidad universal |
| **HTTP/2** | TCP + TLS (`443`) | Multiplexación binaria en una sola conexión, compresión HPACK | Requiere TLS con ALPN (`h2`), reduce latencia sin cambiar la aplicación |
| **HTTP/3** | **QUIC sobre UDP (`443/udp`)** | TLS 1.3 integrado en el transporte, cero bloqueo HoL, migración de conexión móvil | Exige abrir **`443/udp`** en cortafuegos y anunciar cabecera `Alt-Svc: h3=":443"` |

### Códigos de estado esenciales para diagnóstico

- **`2xx` (Éxito):** `200 OK`, `206 Partial Content` (rangos de vídeo/audio).
- **`3xx` (Redirección):** `301 Moved Permanently` (HTTP → HTTPS), `304 Not Modified` (caché válida).
- **`4xx` (Error cliente/acceso):** `401 Unauthorized` (falta autenticación), `403 Forbidden` (prohibido por ACL o permisos), `404 Not Found`, `429 Too Many Requests` (límite de tasa).
- **`5xx` (Error servidor):** `500 Internal Server Error`, `502 Bad Gateway` (backend caído), `503 Service Unavailable`, `504 Gateway Timeout`.

---

## 2. Instalación, módulos y sitios virtuales en Nginx y Apache 2.4

Tanto **Nginx** (arquitectura asíncrona orientada a eventos) como **Apache HTTP Server 2.4** (modelo modular con MPM `event`) coexisten en infraestructuras reales. Nginx destaca como proxy inverso, balanceador y terminación TLS/HTTP3; Apache mantiene excelente flexibilidad por directorio (`.htaccess`) y un ecosistema histórico de módulos.

<iframe class="anatomy-embed" src="../../assets/ud03/arquitectura-nginx-apache-tls.html" loading="lazy"></iframe>

### Nginx: bloques `server`, HTTP/2-HTTP/3 y proxy inverso

```bash
sudo apt update && sudo apt install -y nginx apache2-utils
```

Ejemplo de sitio virtual moderno (`/etc/nginx/sites-available/portal.asir.local.conf`):

```nginx
# Redireccion permanente HTTP -> HTTPS
server {
    listen 80;
    listen [::]:80;
    server_name portal.asir.local www.portal.asir.local;
    return 301 https://portal.asir.local$request_uri;
}

# Sitio virtual HTTPS con HTTP/2, HTTP/3 (QUIC) y TLS 1.3
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    listen 443 quic reuseport;
    listen [::]:443 quic reuseport;
    http2 on;

    server_name portal.asir.local;
    root /var/www/portal/html;
    index index.html;

    ssl_certificate     /etc/letsencrypt/live/portal.asir.local/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/portal.asir.local/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers off;

    # Anunciar HTTP/3 y cabeceras de endurecimiento
    add_header Alt-Svc 'h3=":443"; ma=86400' always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Ocultar version y bloquear archivos ocultos (.env, .git)
    server_tokens off;
    location ~ /\. { deny all; }

    # Proxy inverso hacia una aplicacion interna
    location /api/ {
        proxy_pass http://127.0.0.1:8080/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    access_log /var/log/nginx/portal-access.log;
    error_log  /var/log/nginx/portal-error.log warn;
}
```

```bash
sudo ln -s /etc/nginx/sites-available/portal.asir.local.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### Apache 2.4: módulos (`a2enmod`) y *VirtualHosts*

```bash
sudo apt install -y apache2
sudo a2enmod ssl http2 headers rewrite proxy proxy_http status
```

```apache
<VirtualHost *:443>
    ServerName intranet.asir.local
    DocumentRoot /var/www/intranet/html
    Protocols h2 http/1.1

    SSLEngine on
    SSLCertificateFile    /etc/ssl/certs/intranet.crt
    SSLCertificateKeyFile /etc/ssl/private/intranet.key

    <Directory /var/www/intranet/html>
        Options -Indexes +FollowSymLinks
        AllowOverride None
        Require all granted
    </Directory>

    Header always set X-Content-Type-Options "nosniff"
    Header always set X-Frame-Options "SAMEORIGIN"

    ErrorLog  ${APACHE_LOG_DIR}/intranet-error.log
    CustomLog ${APACHE_LOG_DIR}/intranet-access.log combined
</VirtualHost>
```

En `/etc/apache2/conf-enabled/security.conf` establece siempre `ServerTokens Prod` y `ServerSignature Off` y valida con `sudo apache2ctl configtest`.

---

## 3. Certificados digitales TLS y Let's Encrypt (ACME)

El cifrado **HTTPS (TLS 1.2 / TLS 1.3)** garantiza **confidencialidad**, **integridad** y **autenticidad** del servidor mediante certificados digitales X.509 firmados por una Autoridad de Certificación (CA).

### Emisión automatizada en producción con Let's Encrypt y Certbot

En servidores públicos con dominio DNS válido, **Certbot** automatiza el reto **ACME** (`HTTP-01` o `DNS-01`) y programa un temporizador `systemd` para renovar certificados cada 60–90 días:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d portal.asir.local -d www.portal.asir.local --redirect --agree-tos -m admin@asir.local
sudo certbot renew --dry-run
```

### Certificados en redes internas de laboratorio (OpenSSL con SAN)

En entornos aislados (`*.asir.local`) genera un certificado con extensión **`subjectAltName` (SAN)** obligatoria para navegadores modernos (o utiliza una CA local con `mkcert`):

```bash
openssl req -x509 -newkey rsa:4096 -sha256 -days 365 -nodes \
  -keyout /etc/ssl/private/portal.asir.local.key \
  -out /etc/ssl/certs/portal.asir.local.crt \
  -subj "/CN=portal.asir.local" \
  -addext "subjectAltName=DNS:portal.asir.local,DNS:www.portal.asir.local,IP:10.20.0.20"
sudo chmod 600 /etc/ssl/private/portal.asir.local.key
```

---

## 4. Autenticación, control de acceso, monitorización y registros

<iframe class="anatomy-embed" src="../../assets/ud03/control-acceso-logs-web.html" loading="lazy"></iframe>

### Autenticación HTTP y control de acceso por IP

Crea un archivo de credenciales con hash **bcrypt** (`-B`) **fuera** del `DocumentRoot`:

```bash
sudo htpasswd -cB /etc/nginx/.htpasswd-admin admin_sri
sudo chown root:www-data /etc/nginx/.htpasswd-admin
sudo chmod 640 /etc/nginx/.htpasswd-admin
```

Combina en Nginx restricción por subred, autenticación básica y límite de peticiones por segundo contra fuerza bruta:

```nginx
# En el bloque http {}
limit_req_zone $binary_remote_addr zone=zona_admin:10m rate=5r/s;

# Dentro del bloque server {}
location /admin/ {
    allow 10.20.0.0/24;
    deny all;

    auth_basic "Panel restringido SRI";
    auth_basic_user_file /etc/nginx/.htpasswd-admin;
    limit_req zone=zona_admin burst=10 nodelay;
}
```

### Monitorización del estado y pruebas de carga

Habilita `stub_status` en Nginx (o `mod_status` en Apache) **restringido exclusivamente a `127.0.0.1`** para evitar exponer métricas internas a Internet:

```nginx
location = /nginx_status {
    stub_status;
    allow 127.0.0.1;
    deny all;
    access_log off;
}
```

```bash
# Consultar conexiones activas y realizar una prueba de carga controlada
curl -s http://127.0.0.1/nginx_status
ab -n 1000 -c 25 https://portal.asir.local/
```

### Análisis de registros y estadísticas

Los logs de acceso (`access.log`) y error (`error.log`) son la principal fuente de evidencias para detectar incidencias y generar informes de uso:

```bash
# Top 10 IPs con más peticiones y resumen de códigos HTTP
awk '{print $1}' /var/log/nginx/portal-access.log | sort | uniq -c | sort -rn | head -n 10
awk '{print $9}' /var/log/nginx/portal-access.log | sort | uniq -c | sort -rn

# Generar informe HTML interactivo de estadísticas con GoAccess
sudo goaccess /var/log/nginx/portal-access.log --log-format=COMBINED -o /tmp/informe-web.html
```

---

## 5. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Fundamentos HTTP/1.1, HTTP/2, HTTP/3 y análisis de cabeceras | `CE3a` | [Ir a Act. 1](../../ejercicios/ud03.md#act-1-protocolos-http-cabeceras) |
| **Act. 2** | Despliegue multi-sitio con Nginx y Apache 2.4 + módulos | `CE3b`, `CE3c`, `CE3d` | [Ir a Act. 2](../../ejercicios/ud03.md#act-2-nginx-apache-modulos-virtualhosts) |
| **Act. 3** | Autenticación `bcrypt`, ACL por IP y limitación de tasa | `CE3e` | [Ir a Act. 3](../../ejercicios/ud03.md#act-3-autenticacion-control-acceso) |
| **Act. 4** | Certificados digitales TLS, Let's Encrypt/SAN y endurecimiento HTTPS | `CE3f`, `CE3g` | [Ir a Act. 4](../../ejercicios/ud03.md#act-4-certificados-tls-seguridad) |
| **Act. 5** | Monitorización (`stub_status`), prueba de carga y análisis de logs | `CE3h`, `CE3i` | [Ir a Act. 5](../../ejercicios/ud03.md#act-5-monitorizacion-logs-web) |
| **Act. 6** | Documentación operativa y checklist de producción Web | `CE3j` | [Ir a Act. 6](../../ejercicios/ud03.md#act-6-documentacion-web) |

---

## 6. Recursos y lecturas complementarias

- [Nginx — Documentación oficial](https://nginx.org/en/docs/)
- [Apache HTTP Server 2.4 — Documentación oficial](https://httpd.apache.org/docs/2.4/)
- [Mozilla SSL Configuration Generator](https://ssl-config.mozilla.org/)
- [Let's Encrypt — Funcionamiento del protocolo ACME](https://letsencrypt.org/es/how-it-works/)
- [Manual de diagnóstico de DNS, TLS y correo electrónico](../../recursos/manuales/diagnostico-dns-tls-correo.md)
