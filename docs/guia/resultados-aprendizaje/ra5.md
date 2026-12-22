---
hide:
  - navigation
---

# RA5. Administra servidores de correo electrónico, aplicando criterios de configuración y garantizando la seguridad del servicio.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA5` |
| **Peso en el módulo** | **16 %** |
| **Unidad didáctica asociada** | [UD5. Administración de servidores de correo electrónico](../../temario/ud05/index.md) |
| **Boletín de prácticas** | [Boletín UD5](../../ejercicios/ud05.md) |
| **Número de criterios** | 9 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE5a** | Se han descrito los diferentes protocolos que intervienen en el envío y recogida del correo electrónico. | 10 % | 1,60 % |
| **CE5b** | Se ha instalado y configurado un servidor de correo electrónico. | 15 % | 2,40 % |
| **CE5c** | Se han creado cuentas de usuario y verificado el acceso de las mismas. | 10 % | 1,60 % |
| **CE5d** | Se han establecido y aplicado métodos para impedir usos indebidos del servidor de correo electrónico. | 15 % | 2,40 % |
| **CE5e** | Se han instalado servicios para permitir la recogida remota del correo existente en los buzones de usuario. | 10 % | 1,60 % |
| **CE5f** | Se han usado clientes de correo electrónico para enviar y recibir correo desde las cuentas creadas en el servidor. | 10 % | 1,60 % |
| **CE5g** | Se han utilizado la firma digital y el correo cifrado. | 10 % | 1,60 % |
| **CE5h** | Se ha configurado el servidor de correo como un servicio seguro. | 12 % | 1,92 % |
| **CE5i** | Se ha elaborado documentación relativa a la instalación, configuración y recomendaciones de uso del servicio. | 8 % | 1,28 % |
| **Total** | **9 criterios de evaluación** | **100 %** | **16,00 %** |

---

## Rúbrica de evaluación (UD5 · Correo electrónico y seguridad)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue y aseguramiento de **Postfix**, **Dovecot**, **Roundcube**, **SPF/DKIM/DMARC** y **OpenPGP/S-MIME** trabajados en el [Boletín UD5](../../ejercicios/ud05.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE5a** *(10 %)*<br>Protocolos de correo | Confunde SMTP con IMAP/POP3 y sus puertos. | Nombra SMTP e IMAP sin distinguir MUA, MSA, MTA y MDA. | Describe el papel de MUA, MSA (`587`/`465`), MTA (`25`), MDA/LMTP, IMAP (`143`/`993`), POP3 (`110`/`995`) y registros DNS (`MX`, `PTR`). | Traza el recorrido completo de un mensaje entre dos dominios interpretando cabeceras `Received`, `Envelope-From` y `From`. | Analiza diferencias entre `mbox` y `Maildir`, extensiones ESMTP (`STARTTLS`, `AUTH`, `PIPELINING`) y modernización hacia JMAP. |
| **CE5b** *(15 %)*<br>Instalación Postfix | Postfix no arranca o no acepta correo local. | Instala Postfix con parámetros por defecto sin configurar dominio ni `Maildir`. | Instala y configura **Postfix** (`myhostname`, `mydomain`, `mydestination`, `home_mailbox = Maildir/`) integrando resolución DNS `MX` y comprobando colas (`postqueue -p`). | Habilita el servicio `submission` (`587`) / `submissions` (`465`) en `master.cf` con SASL delegada en Dovecot y límites de tamaño. | Despliega arquitectura con dominios/usuarios virtuales o contenedor reproducible, alias (`newaliases`) y entrega por LMTP. |
| **CE5c** *(10 %)*<br>Cuentas y alias | No crea cuentas operativas ni verifica buzones. | Crea usuarios pero no llegan mensajes al buzón o fallan los alias. | Crea cuentas de correo, alias (`postmaster`, `soporte`) y verifica la entrega real en `Maildir/` y los logs `/var/log/mail.log`. | Gestiona grupos/redirecciones y cuotas de buzón, comprobando la recepción correcta y los errores de rebote controlados. | Automatiza el aprovisionamiento de cuentas/alias con validación inmediata mediante `swaks` o `doveadm`. |
| **CE5d** *(15 %)*<br>Prevención de abuso | El servidor queda como *open relay* o sin defensa contra suplantación. | Aplica alguna restricción sin probar el rechazo de *relay* no autorizado. | Bloquea *open relay* (`smtpd_relay_restrictions`), exige autenticación SASL y publica registros **SPF**, **DKIM** (OpenDKIM/Rspamd) y **DMARC**. | Verifica en cabeceras `Authentication-Results` el resultado `spf=pass`, `dkim=pass` y `dmarc=pass`, añadiendo filtrado antispam/antivirus (Rspamd). | Ejecuta pruebas explícitas de *open relay* y suplantación demostrando rechazo `554`/`550` y analiza informes DMARC. |
| **CE5e** *(10 %)*<br>Recogida remota Dovecot | No consigue configurar IMAP/POP3 para clientes remotos. | Activa IMAP en claro sin especificar `mail_location` ni autenticación. | Instala y configura **Dovecot** (`imap` / `imaps 993`, `mail_location = maildir:~/Maildir`) y verifica el acceso remoto con `openssl s_client` o cliente. | Integra el socket SASL (`auth-client`) de Dovecot con Postfix y deshabilita autenticación en texto plano sin TLS (`disable_plaintext_auth = yes`). | Configura filtros **Sieve** (`ManageSieve`), cuotas IMAP y verificación de buzones con `doveadm`. |
| **CE5f** *(10 %)*<br>Clientes MUA y Webmail | No envía ni recibe correo desde ningún cliente. | Solo envía correo por consola sin cliente gráfico ni webmail. | Configura **Thunderbird** (o cliente equivalente) y **Roundcube** webmail para enviar y recibir mensajes entre cuentas del dominio. | Comprueba sincronización de carpetas IMAP (`Sent`, `Drafts`, `Trash`, `Junk`) entre cliente de escritorio y Roundcube. | Configura autodetección básica (registros SRV/autoconfig) y comprueba trazas completas de envío y entrega en cliente y servidor. |
| **CE5g** *(10 %)*<br>Firma y cifrado | No distingue cifrado de transporte (TLS) de cifrado de contenido (PGP/S-MIME). | Genera un par de claves pero no firma ni cifra mensajes reales. | Genera claves **OpenPGP** (o S-MIME), intercambia claves públicas y envía/verifica un mensaje **firmado digitalmente y cifrado** extremo a extremo. | Demuestra en el mensaje crudo (`view source`) que el cuerpo queda cifrado e ilegible para el servidor y valida la integridad de la firma. | Documenta el ciclo de vida de claves (huella digital, revocación y respaldo seguro) aplicando buenas prácticas de privacidad. |
| **CE5h** *(12 %)*<br>Correo seguro TLS | Transmite credenciales y correo sin cifrar por puertos `25`/`143`. | Activa TLS con protocolos obsoletos o permitiendo login en claro. | Fuerza **STARTTLS/TLS 1.2+** en Postfix (`587`/`465`) y **IMAPS (`993`)** en Dovecot con certificados válidos y autenticación cifrada obligatoria. | Implementa TLS oportunista en puerto `25`, cabeceras limpias y protección contra fuerza bruta (`fail2ban`). | Añade registros **MTA-STS** o **TLSA (DANE)** con DNSSEC y audita el cifrado real con `openssl s_client -starttls smtp`. |
| **CE5i** *(8 %)*<br>Documentación | No documenta la arquitectura ni la configuración. | Adjunta fragmentos sueltos sin comandos de diagnóstico ni DNS. | Documenta instalación, registros DNS (`MX`, `SPF`, `DKIM`, `DMARC`), configuración de Postfix/Dovecot/Roundcube y guía para usuarios. | Incluye diagrama de flujo y puertos, pruebas con `swaks`/`openssl` y guía de resolución de errores de entrega y spam. | Redacta un manual de explotación completo versionado en Git listo para auditoría y mantenimiento continuo. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
