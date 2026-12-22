---
hide:
  - navigation
---

# UD5. Administración de servidores de correo electrónico

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA5. Administra servidores de correo electrónico, aplicando criterios de configuración y garantizando la seguridad del servicio.](../../guia/resultados-aprendizaje/ra5.md) |
| **Peso en el módulo** | **16 %** (`CE5a`–`CE5i`) |
| **Temas clave** | Arquitectura MUA/MSA/MTA/MDA, Postfix, Dovecot (IMAPS/LMTP/SASL), Roundcube, prevención de *open relay*, SPF, DKIM, DMARC, TLS/STARTTLS, firma digital y cifrado OpenPGP/S-MIME |
| **Boletín práctico** | [Boletín UD5 — Actividades y casos prácticos](../../ejercicios/ud05.md) |

---

## 1. Arquitectura y protocolos del correo electrónico

El correo electrónico es un servicio federado y descentralizado donde intervienen cuatro agentes diferenciados y varios protocolos especializados sobre TCP:

| Rol | Sigla | Software habitual | Protocolos y puertos | Función principal |
| :--- | :---: | :--- | :--- | :--- |
| **Cliente de correo** | **MUA** | Thunderbird, Roundcube, Apple Mail | `587`/`465` (envío), `993` (lectura) | Redacción, lectura, firma/cifrado PGP y gestión de carpetas |
| **Agente de envío** | **MSA** | **Postfix** (`submission`/`submissions`) | `587` (STARTTLS) · `465` (TLS implícito) | Recibe correo **autenticado (SASL)** desde clientes del dominio |
| **Agente de transferencia** | **MTA** | **Postfix** (`smtp`) | `25` (SMTP + STARTTLS oportunista) | Enruta correo entre servidores consultando registros DNS **`MX`** |
| **Agente de entrega / acceso** | **MDA** | **Dovecot** (`lmtp`, `imap`) | LMTP (socket local), **IMAPS `993`**, POP3S `995` | Deposita mensajes en `Maildir/` y sirve los buzones remotos |

<iframe class="anatomy-embed" src="../../assets/ud05/arquitectura-correo-smtp-imap.html" loading="lazy"></iframe>

### Formatos de buzón y protocolos de recogida

- **`Maildir` (recomendado) frente a `mbox`:** `Maildir` guarda cada correo como un archivo independiente dentro de `~/Maildir/{new,cur,tmp}`, evitando corrupción y bloqueos concurrentes propios del antiguo archivo único `mbox`.
- **IMAP (`993/tcp` IMAPS) frente a POP3 (`995/tcp` POP3S):** IMAP mantiene carpetas, estados (leído, respondido, borrador) y búsquedas sincronizados en el servidor para múltiples dispositivos; POP3 fue concebido para descargar y borrar mensajes en un único equipo.

---

## 2. Instalación y configuración de Postfix y Dovecot

### 2.1. Postfix como MTA y MSA seguro (`/etc/postfix/main.cf`)

```bash
sudo apt update
sudo apt install -y postfix dovecot-core dovecot-imapd dovecot-lmtpd opendkim opendkim-tools swaks
```

```ini
# Identidad y dominios locales
myhostname = mail.asir.local
mydomain = asir.local
myorigin = $mydomain
mydestination = $myhostname, $mydomain, localhost.localdomain, localhost
inet_interfaces = all
inet_protocols = ipv4

# Almacenamiento Maildir y entrega mediante Dovecot LMTP
home_mailbox = Maildir/
mailbox_transport = lmtp:unix:private/dovecot-lmtp

# Redes confiables y prevencion estricta contra OPEN RELAY
mynetworks = 127.0.0.0/8 [::ffff:127.0.0.0]/104 [::1]/128
smtpd_relay_restrictions =
    permit_mynetworks,
    permit_sasl_authenticated,
    reject_unauth_destination

smtpd_recipient_restrictions =
    permit_mynetworks,
    permit_sasl_authenticated,
    reject_non_fqdn_recipient,
    reject_unknown_recipient_domain,
    reject_unauth_pipelining

# Cifrado TLS moderno (entrada y salida)
smtpd_tls_cert_file = /etc/ssl/certs/mail.asir.local.crt
smtpd_tls_key_file  = /etc/ssl/private/mail.asir.local.key
smtpd_tls_security_level = may
smtpd_tls_auth_only = yes
smtpd_tls_protocols = !SSLv2, !SSLv3, !TLSv1, !TLSv1.1
smtp_tls_security_level = may

# Autenticacion SASL delegada en Dovecot
smtpd_sasl_type = dovecot
smtpd_sasl_path = private/auth
smtpd_sasl_auth_enable = yes
smtpd_helo_required = yes
disable_vrfy_command = yes

# Integracion de firma DKIM (Milter de OpenDKIM o Rspamd)
milter_default_action = accept
smtpd_milters = inet:127.0.0.1:8891
non_smtpd_milters = $smtpd_milters
```

En `/etc/postfix/master.cf` habilita el servicio **`submission` (puerto `587`)** exigiendo obligatoriamente cifrado TLS y autenticación SASL:

```ini
submission inet n       -       y       -       -       smtpd
  -o syslog_name=postfix/submission
  -o smtpd_tls_security_level=encrypt
  -o smtpd_sasl_auth_enable=yes
  -o smtpd_tls_auth_only=yes
  -o smtpd_reject_unlisted_recipient=no
  -o smtpd_recipient_restrictions=permit_sasl_authenticated,reject
```

### 2.2. Dovecot: IMAPS (`993`), LMTP y SASL para Postfix

Puntos clave en `/etc/dovecot/conf.d/`:

```ini
# 10-mail.conf
mail_location = maildir:~/Maildir

# 10-auth.conf (jamas permitir contraseñas en texto plano sin TLS)
disable_plaintext_auth = yes
auth_mechanisms = plain login

# 10-ssl.conf
ssl = required
ssl_min_protocol = TLSv1.2
ssl_cert = </etc/ssl/certs/mail.asir.local.crt
ssl_key  = </etc/ssl/private/mail.asir.local.key

# 10-master.conf (sockets compartidos con Postfix dentro de su chroot)
service auth {
  unix_listener /var/spool/postfix/private/auth {
    mode = 0660
    user = postfix
    group = postfix
  }
}
service lmtp {
  unix_listener /var/spool/postfix/private/dovecot-lmtp {
    mode = 0600
    user = postfix
    group = postfix
  }
}
```

### 2.3. Cuentas, alias y webmail Roundcube

```bash
# Crear cuentas de usuario y alias de administracion
sudo useradd -m -s /usr/sbin/nologin alumna1 && sudo passwd alumna1
echo "soporte: alumna1" | sudo tee -a /etc/aliases
sudo newaliases
sudo postfix check && sudo systemctl reload postfix dovecot
```

**Roundcube** actúa como MUA basado en web desplegado sobre Nginx/Apache + PHP-FPM conectando contra `tls://mail.asir.local:587` (envío) y `ssl://mail.asir.local:993` (lectura IMAP), ofreciendo acceso inmediato desde cualquier navegador sin instalar software cliente.

---

## 3. Prevención de abuso: SPF, DKIM, DMARC y antispam

El correo electrónico es el principal vector de *phishing*, suplantación (*spoofing*) y *spam*. Ningún servidor moderno puede operar en producción sin tres pilares DNS criptográficos y de reputación:

<iframe class="anatomy-embed" src="../../assets/ud05/seguridad-spf-dkim-dmarc.html" loading="lazy"></iframe>

### Registros DNS obligatorios en la zona `asir.local`

```bind
; 1. MX y resolucion inversa PTR coherente con myhostname
@                   IN MX  10 mail.asir.local.
mail                IN A      10.20.0.25

; 2. SPF: autoriza unicamente a los servidores MX del dominio y rechaza el resto (-all)
@                   IN TXT "v=spf1 mx -all"

; 3. DKIM: clave publica publicada bajo <selector>._domainkey
default._domainkey  IN TXT "v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8A..."

; 4. DMARC: exige alineamiento SPF/DKIM, rechaza fallos y envia informes agregados (rua)
_dmarc              IN TXT "v=DMARC1; p=reject; rua=mailto:dmarc@asir.local; adkim=s; aspf=s"
```

- **Generación de claves DKIM:** `opendkim-genkey -b 2048 -d asir.local -D /etc/dkimkeys -s default -v` crea la clave privada (`default.private`, solo legible por `opendkim`) y el registro TXT (`default.txt`) para copiar a BIND9.
- **Filtrado antispam moderno:** herramientas como **Rspamd** evalúan simultáneamente SPF, DKIM, DMARC, listas negras RBL, análisis bayesiano y virus (ClamAV) marcando o rechazando mensajes maliciosos antes de llegar al buzón.

---

## 4. Firma digital y cifrado extremo a extremo (OpenPGP y S/MIME)

Es fundamental distinguir dos capas complementarias de protección:

- **Cifrado de transporte (STARTTLS / IMAPS):** cifra el enlace entre servidores o cliente-servidor, pero el mensaje se almacena descifrado en el servidor de correo.
- **Cifrado y firma de contenido (**OpenPGP** / **S/MIME**):** protege el mensaje **extremo a extremo (E2EE)** entre remitente y destinatario mediante criptografía asimétrica:
  - **Firma digital** (con la clave **privada** del remitente): garantiza **autenticidad**, **integridad** y **no repudio**.
  - **Cifrado del cuerpo** (con la clave **pública** del destinatario): garantiza **confidencialidad** incluso si un tercero compromete el servidor de correo.

```bash
# Generar par de claves OpenPGP Ed25519/Cv25519 en linea de comandos
gpg --quick-generate-key "Alumna Uno <alumna1@asir.local>" default default 2y
gpg --armor --export alumna1@asir.local > alumna1-pub.asc
```

**Mozilla Thunderbird** integra soporte nativo de **OpenPGP** y **S/MIME** sin extensiones adicionales, permitiendo importar claves públicas, firmar digitalmente los envíos y cifrar el cuerpo de los correos.

---

## 5. Verificación y resolución de incidencias

```bash
# Ver cola de correo y registros en tiempo real
mailq
sudo tail -f /var/log/mail.log

# Verificar STARTTLS en puerto 587 e IMAPS en puerto 993
openssl s_client -connect mail.asir.local:587 -starttls smtp -brief </dev/null
openssl s_client -connect mail.asir.local:993 -brief </dev/null

# Probar envio autenticado y verificar bloqueo de open relay con swaks
swaks --to alumna1@asir.local --from admin@asir.local --server mail.asir.local:587 \
      --tls --auth LOGIN --auth-user admin@asir.local
```

---

## 6. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Arquitectura MUA/MSA/MTA/MDA, protocolos y trazado de cabeceras | `CE5a` | [Ir a Act. 1](../../ejercicios/ud05.md#act-1-protocolos-arquitectura-correo) |
| **Act. 2** | Instalación de Postfix, Dovecot (IMAPS/LMTP) y cuentas/alias | `CE5b`, `CE5c`, `CE5e` | [Ir a Act. 2](../../ejercicios/ud05.md#act-2-postfix-dovecot-cuentas) |
| **Act. 3** | Seguridad TLS obligatoria, bloqueo *open relay* y SPF/DKIM/DMARC | `CE5d`, `CE5h` | [Ir a Act. 3](../../ejercicios/ud05.md#act-3-seguridad-spf-dkim-dmarc) |
| **Act. 4** | Envío y recepción con Thunderbird y webmail Roundcube | `CE5f` | [Ir a Act. 4](../../ejercicios/ud05.md#act-4-clientes-thunderbird-roundcube) |
| **Act. 5** | Firma digital y cifrado extremo a extremo con OpenPGP | `CE5g` | [Ir a Act. 5](../../ejercicios/ud05.md#act-5-firma-cifrado-openpgp) |
| **Act. 6** | Documentación operativa del servicio de correo seguro | `CE5i` | [Ir a Act. 6](../../ejercicios/ud05.md#act-6-documentacion-correo) |

---

## 7. Recursos y lecturas complementarias

- [Postfix Documentation — Referencia oficial](https://www.postfix.org/documentation.html)
- [Dovecot Documentation — IMAP, LMTP y SASL](https://doc.dovecot.org/)
- [LearnDMARC — Simulador interactivo de SPF, DKIM y DMARC](https://www.learndmarc.com/)
- [Manual de diagnóstico de DNS, TLS y correo electrónico](../../recursos/manuales/diagnostico-dns-tls-correo.md)
- [Roundcube Webmail — Documentación oficial](https://roundcube.net/)
