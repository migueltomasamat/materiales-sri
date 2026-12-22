---
hide:
  - navigation
---

# RA3. Administra servidores Web aplicando criterios de configuración y asegurando el funcionamiento del servicio.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA3` |
| **Peso en el módulo** | **15 %** |
| **Unidad didáctica asociada** | [UD3. Administración de servidores Web (HTTP/HTTPS)](../../temario/ud03/index.md) |
| **Boletín de prácticas** | [Boletín UD3](../../ejercicios/ud03.md) |
| **Número de criterios** | 10 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE3a** | Se han descrito los fundamentos y protocolos en los que se basa el funcionamiento de un servidor Web. | 8 % | 1,20 % |
| **CE3b** | Se han instalado y configurado servidores Web. | 12 % | 1,80 % |
| **CE3c** | Se ha ampliado la funcionalidad del servidor mediante la activación y configuración de módulos. | 10 % | 1,50 % |
| **CE3d** | Se han creado y configurado sitios virtuales. | 12 % | 1,80 % |
| **CE3e** | Se han configurado los mecanismos de autenticación y control de acceso del servidor. | 10 % | 1,50 % |
| **CE3f** | Se han obtenido e instalado certificados digitales. | 12 % | 1,80 % |
| **CE3g** | Se han establecido mecanismos para asegurar las comunicaciones entre el cliente y el servidor. | 12 % | 1,80 % |
| **CE3h** | Se han realizado pruebas de monitorización del servicio. | 8 % | 1,20 % |
| **CE3i** | Se han analizado los registros del servicio para la elaboración de estadísticas y la resolución de incidencias. | 8 % | 1,20 % |
| **CE3j** | Se ha elaborado documentación relativa a la instalación, configuración y recomendaciones de uso del servicio. | 8 % | 1,20 % |
| **Total** | **10 criterios de evaluación** | **100 %** | **15,00 %** |

---

## Rúbrica de evaluación (UD3 · Servidores Web HTTP/HTTPS)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue y endurecimiento de **Nginx** y **Apache 2.4** con HTTP/2-HTTP/3, TLS/Let's Encrypt, control de acceso y observabilidad trabajados en el [Boletín UD3](../../ejercicios/ud03.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE3a** *(8 %)*<br>Fundamentos HTTP | Desconoce la estructura de mensajes HTTP y sus códigos de estado. | Reconoce métodos básicos (`GET`/`POST`) sin diferenciar versiones del protocolo. | Describe arquitectura cliente-servidor, cabeceras, códigos `1xx`–`5xx` y evolución HTTP/1.1 → HTTP/2 → HTTP/3 (QUIC). | Analiza multiplexación, compresión de cabeceras (HPACK/QPACK), caché HTTP (`ETag`, `Cache-Control`) y SNI. | Diagnóstica flujos reales HTTP/2 y HTTP/3 con `curl --http2`/`--http3` y DevTools justificando mejoras de latencia. |
| **CE3b** *(12 %)*<br>Instalación Nginx/Apache | No consigue arrancar el servidor web o devuelve errores graves. | Instala el paquete por defecto sin ajustar directivas principales ni permisos. | Instala y configura **Nginx** y **Apache 2.4** validando sintaxis (`nginx -t`, `apache2ctl configtest`) y sirviendo contenido propio. | Ajusta `worker_processes`/MPM `event`, compresión `gzip`/`brotli`, páginas de error personalizadas y permisos `www-data`. | Despliega escenarios reproducibles en Linux y Docker Compose combinando proxy inverso y balanceo de carga *upstream*. |
| **CE3c** *(10 %)*<br>Módulos del servidor | No activa ni configura módulos adicionales. | Activa un módulo pero sin configurar directivas efectivas. | Activa y configura módulos (`rewrite`, `headers`, `ssl`, `http2`, `proxy_http`, `status` en Apache o módulos equivalentes en Nginx). | Implementa reglas de reescritura limpias, proxy inverso hacia servicios internos y compresión eficiente. | Evalúa el impacto en seguridad y rendimiento de cada módulo activado deshabilitando cualquier módulo innecesario. |
| **CE3d** *(12 %)*<br>Sitios virtuales | Sirve un único sitio en la ruta por defecto. | Crea dos sitios virtuales pero colisionan en `ServerName` o puertos. | Configura múltiples sitios virtuales basados en nombre (y puerto/IP) con raíces documentales y logs independientes. | Integra resolución DNS local (`A`/`CNAME`) y bloque *default* seguro que rechaza peticiones a hosts desconocidos. | Despliega arquitectura multi-sitio con redirecciones canónicas (`www` → raíz), aliases y configuración modular reutilizable (`snippets`). |
| **CE3e** *(10 %)*<br>Autenticación y acceso | Deja áreas privadas abiertas o usa archivos de contraseñas accesibles vía web. | Configura `.htpasswd` sin proteger el archivo ni combinar restricciones de red. | Configura autenticación HTTP (`htpasswd` con `bcrypt`) y control de acceso por IP (`allow`/`deny`, `Require ip`), deshabilitando índices. | Combina autenticación con protección contra fuerza bruta (`limit_req_zone` / `fail2ban`) y bloqueo de ficheros ocultos. | Implementa autenticación mutua con certificados de cliente (**mTLS**) o integración con proveedor de identidad (*auth_request*). |
| **CE3f** *(12 %)*<br>Certificados digitales | No genera ni instala certificados válidos. | Instala un certificado pero con cadena incompleta o clave con permisos inseguros. | Obtiene/genera e instala certificados X.509 (CA local/OpenSSL o **Let's Encrypt/Certbot**) con permisos estrictos en la clave privada. | Configura `SAN` (Subject Alternative Name) para múltiples dominios y automatiza la renovación ACME (`certbot renew --dry-run`). | Audita la cadena completa de confianza, fecha de caducidad y OCSP Stapling con `openssl s_client`. |
| **CE3g** *(12 %)*<br>Comunicaciones seguras | Mantiene HTTP sin cifrar o protocolos obsoletos (TLS 1.0/1.1). | Activa HTTPS sin redirección desde el puerto 80 ni cabeceras de seguridad. | Activa **TLS 1.2/1.3**, redirige `80 → 443` (`301`), oculta versión del servidor y añade cabeceras (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`). | Ajusta suites criptográficas modernas (AEAD + PFS), añade `CSP` básica y habilita HTTP/2 o HTTP/3 sobre TLS. | Valida el endurecimiento con herramientas de auditoría (`curl -I`, `testssl.sh`/Mozilla SSL Config) logrando configuración sin alertas críticas. |
| **CE3h** *(8 %)*<br>Monitorización | No comprueba el estado ni la carga del servidor. | Comprueba solo `systemctl status` sin métricas de tráfico. | Habilita endpoints internos de estado (`ngx_http_stub_status_module` / `mod_status`) restringidos a `localhost` y ejecuta pruebas de carga (`ab`/`wrk`). | Interpreta conexiones activas, peticiones por segundo, latencia percentil y consumo de CPU/RAM bajo carga. | Expone métricas hacia un *exporter* (Prometheus) o script de alertas comprobando umbrales de disponibilidad y latencia. |
| **CE3i** *(8 %)*<br>Análisis de registros | No consulta ni interpreta `access.log` o `error.log`. | Localiza los logs pero no extrae estadísticas ni causas de fallo. | Analiza logs de acceso y error para diagnosticar `403`, `404`, `502`/`504` y genera informes estadísticos (`goaccess` o `awk`). | Personaliza `log_format` (tiempo de respuesta, *upstream*, TLS) y configura rotación con `logrotate`. | Correlaciona registros de acceso, error y `journalctl` para resolver incidencias reales y detectar patrones anómalos de tráfico. |
| **CE3j** *(8 %)*<br>Documentación | No documenta la instalación ni el uso del servicio. | Entrega notas incompletas sin comandos de verificación. | Documenta instalación, sitios virtuales, certificados, medidas de seguridad y recomendaciones de uso y mantenimiento. | Incluye tabla de puertos/rutas, política de renovación de certificados y guía de diagnóstico ante errores frecuentes. | Elabora documentación técnica profesional versionada en Git con pruebas reproducibles y checklist de puesta en producción. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
