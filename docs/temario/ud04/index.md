---
hide:
  - navigation
---

# UD4. Servicios de transferencia de archivos (FTPS/SFTP)

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA4. Administra servicios de transferencia de archivos asegurando y limitando el acceso a la información.](../../guia/resultados-aprendizaje/ra4.md) |
| **Peso en el módulo** | **12 %** (`CE4a`–`CE4i`) |
| **Temas clave** | FTP, FTPS explícito (`vsftpd`), OpenSSH SFTP con `ChrootDirectory`, modos activo y pasivo tras NAT/firewall, usuarios/grupos, acceso anónimo, límites y cuotas, clientes CLI/gráficos y acceso web |
| **Boletín práctico** | [Boletín UD4 — Actividades y casos prácticos](../../ejercicios/ud04.md) |

---

## 1. Utilidad y modos de operación de la transferencia de archivos

El servicio de transferencia de archivos permite publicar repositorios de descarga, recibir ficheros de clientes o intercambiar respaldos y contenidos entre equipos de forma controlada. Históricamente se basó en **FTP (RFC 959)**, pero su transmisión en texto plano obliga hoy a emplear variantes cifradas:

| Protocolo | Puertos | Cifrado | Comportamiento con NAT / Firewall | Uso recomendado en 2026 |
| :---: | :---: | :--- | :--- | :--- |
| **FTP** | `21` + `20`/efímeros | Ninguno (credenciales y datos en claro) | Complejo (doble canal) | **Obsoleto** salvo redes aisladas heredadas |
| **FTPS (explícito)** | `21` (`AUTH TLS`) + rango pasivo | **TLS 1.2/1.3** en control y datos | Exige abrir rango `pasv_min_port`–`pasv_max_port` y fijar `pasv_address` | Interoperabilidad con clientes FTP corporativos |
| **SFTP (SSH)** | **Solo `TCP 22`** | **SSHv2** (claves Ed25519 / cifrado total) | **Óptimo:** canal único cifrado sin puertos efímeros | **Estándar recomendado** para transferencias seguras |
| **HTTPS / WebDAV** | `TCP 443` | **TLS 1.3** | Transparente tras proxies y navegadores modernos | Descargas públicas o portales web para usuarios finales |

### Modo activo (`PORT`) frente a modo pasivo (`PASV`)

FTP utiliza dos conexiones TCP separadas: **canal de control** (`21`) para comandos y **canal de datos** para listados (`LIST`) y ficheros (`RETR`/`STOR`).

<iframe class="anatomy-embed" src="../../assets/ud04/ftp-activo-pasivo-ftps.html" loading="lazy"></iframe>

- **Modo activo (`PORT`):** el cliente abre un puerto aleatorio y el **servidor** inicia la conexión de datos desde el puerto `20` hacia el cliente. Falla casi siempre cuando el cliente está detrás de un router NAT o cortafuegos doméstico.
- **Modo pasivo (`PASV`):** el **servidor** abre un puerto dentro de un rango configurado (p. ej. `40000`–`40100`) y es el **cliente** quien inicia ambas conexiones TCP. Es el modo estándar en redes con NAT.
- **Tipos de transferencia:** modo **binario (`TYPE I`)** (copia exacta bit a bit, recomendado siempre) frente a modo **ASCII (`TYPE A`)** (convierte saltos de línea `\r\n` ↔ `\n`, pudiendo corromper binarios).

---

## 2. Servidor `vsftpd` con FTPS explícito, anónimo y límites

**`vsftpd`** (*Very Secure FTP Daemon*) es el servidor FTPS de referencia en Linux por su bajo consumo y separación de privilegios.

```bash
sudo apt update && sudo apt install -y vsftpd openssl
```

### Configuración endurecida `/etc/vsftpd.conf`

```ini
listen=YES
listen_ipv6=NO

# Acceso anonimo controlado (solo lectura en directorio dedicado)
anonymous_enable=YES
anon_root=/srv/ftp/publico
no_anon_password=YES
anon_upload_enable=NO
anon_mkdir_write_enable=NO
anon_max_rate=512000

# Usuarios locales enjaulados (chroot)
local_enable=YES
write_enable=YES
local_umask=022
chroot_local_user=YES
allow_writeable_chroot=NO

# Lista blanca de usuarios autorizados (/etc/vsftpd.userlist)
userlist_enable=YES
userlist_file=/etc/vsftpd.userlist
userlist_deny=NO

# Limites de conexiones, sesiones y ancho de banda (bytes/s)
max_clients=50
max_per_ip=4
local_max_rate=2097152
idle_session_timeout=300
data_connection_timeout=120

# Modo pasivo acotado para cortafuegos y NAT
pasv_enable=YES
pasv_min_port=40000
pasv_max_port=40100
pasv_address=10.20.0.30

# Cifrado obligatorio FTPS explicito (TLS 1.2/1.3)
ssl_enable=YES
allow_anon_ssl=NO
force_local_data_ssl=YES
force_local_logins_ssl=YES
ssl_tlsv1=NO
ssl_sslv2=NO
ssl_sslv3=NO
require_ssl_reuse=NO
rsa_cert_file=/etc/ssl/certs/vsftpd.pem
rsa_private_key_file=/etc/ssl/private/vsftpd.key

# Registro de auditoria
xferlog_enable=YES
xferlog_std_format=NO
log_ftp_protocol=YES
ftpd_banner=Servidor FTPS autorizado - ASIR 2.o (accesos monitorizados)
```

!!! warning "Error habitual `500 OOPS: vsftpd: refusing to run with writable root inside chroot()`"
    Por seguridad, `vsftpd` rechaza que la raíz de la jaula `chroot` tenga permisos de escritura para el usuario. La solución limpia (sin activar `allow_writeable_chroot=YES`) consiste en dejar `/home/usuario` con `chmod a-w` (`555`) y crear dentro una subcarpeta `/home/usuario/archivos` propiedad de `usuario:ftpusers` (`750`).

---

## 3. OpenSSH SFTP con jaula `ChrootDirectory`

En la mayoría de organizaciones modernas se sustituye FTPS por **SFTP sobre OpenSSH**, que reutiliza el puerto `TCP 22`, soporta claves públicas Ed25519 y evita abrir rangos de puertos pasivos.

<iframe class="anatomy-embed" src="../../assets/ud04/sftp-chroot-permisos.html" loading="lazy"></iframe>

### Creación de grupo, usuario sin shell y estructura de permisos

```bash
sudo groupadd sftpusers
sudo useradd -m -d /srv/sftp/alumna1 -g sftpusers -s /usr/sbin/nologin alumna1
sudo passwd alumna1

# Requisito ESTRICTO de OpenSSH: el directorio ChrootDirectory DEBE ser propiedad de root:root y no escribible por otros
sudo chown root:root /srv/sftp /srv/sftp/alumna1
sudo chmod 755 /srv/sftp /srv/sftp/alumna1

# Subdirectorio de trabajo donde el usuario si puede subir/descargar
sudo mkdir -p /srv/sftp/alumna1/subidas
sudo chown alumna1:sftpusers /srv/sftp/alumna1/subidas
sudo chmod 750 /srv/sftp/alumna1/subidas
```

### Bloque `Match Group` en `/etc/ssh/sshd_config.d/90-sftp-chroot.conf`

```sshconfig
Subsystem sftp internal-sftp -f AUTH -l INFO

Match Group sftpusers
    ChrootDirectory /srv/sftp/%u
    ForceCommand internal-sftp -u 0027
    AllowTcpForwarding no
    X11Forwarding no
    PermitTunnel no
    PasswordAuthentication yes
```

Valida la sintaxis de SSH antes de recargar para no perder acceso administrativo:

```bash
sudo sshd -t && sudo systemctl reload ssh
```

### Reglas de cortafuegos (`ufw`) para FTPS y SFTP

```bash
sudo ufw allow 22/tcp comment 'SSH y SFTP'
sudo ufw allow 21/tcp comment 'vsftpd control FTPS'
sudo ufw allow 40000:40100/tcp comment 'vsftpd rango pasivo'
```

---

## 4. Clientes en línea de comandos, gráficos y navegador web

### Clientes en línea de comandos (CLI)

```bash
# Probar FTPS explicito con lftp verificando modo pasivo y TLS
lftp -e "set ftp:ssl-force true; set ftp:ssl-protect-data true; set ssl:verify-certificate no; ls; quit" \
  -u alumna1 ftp://10.20.0.30

# Descarga anonima o autenticada con curl
curl -v --ftp-pasv ftp://10.20.0.30/README.txt
curl -k --ssl-reqd --user alumna1:Clave -T informe.pdf ftp://10.20.0.30/archivos/

# Conexion SFTP enjaulada
sftp alumna1@10.20.0.30
# Dentro de sftp: pwd, ls, cd subidas, put informe.pdf, get manual.pdf, bye
```

### Clientes gráficos y situación del navegador web

- **Clientes gráficos multiplataforma:** **FileZilla** y **WinSCP** permiten gestionar perfiles guardados de **FTPS explícito sobre TLS** y **SFTP**, verificar la huella del certificado/clave SSH, alternar entre modo activo y pasivo y visualizar el registro de comandos en tiempo real.
- **El navegador como cliente de transferencia de archivos:** tanto **Google Chrome (v88+)** como **Mozilla Firefox (v90+)** eliminaron el soporte nativo del esquema inseguro `ftp://` por motivos de seguridad (tráfico sin cifrar y superficie de ataque). En la práctica moderna, cuando se necesita ofrecer acceso a un repositorio de ficheros desde el navegador web, se despliega un **portal de descarga HTTPS** (por ejemplo, un índice Nginx/Apache sobre el mismo directorio `/srv/ftp/publico` o una pasarela web como **FileBrowser** / **SFTPGo**) que ofrece descarga y subida segura mediante **TLS 1.3** sin instalar software adicional.

---

## 5. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Comparativa FTP, FTPS, SFTP y canales control/datos | `CE4a` | [Ir a Act. 1](../../ejercicios/ud04.md#act-1-protocolos-modos-transferencia) |
| **Act. 2** | Instalación de `vsftpd` con FTPS explícito y modo activo/pasivo | `CE4b`, `CE4f` | [Ir a Act. 2](../../ejercicios/ud04.md#act-2-vsftpd-ftps-activo-pasivo) |
| **Act. 3** | Usuarios, grupos, acceso anónimo y límites de conexiones/tasa | `CE4c`, `CE4d`, `CE4e` | [Ir a Act. 3](../../ejercicios/ud04.md#act-3-usuarios-anonimo-limites) |
| **Act. 4** | Servidor OpenSSH SFTP con jaula `ChrootDirectory` | `CE4b`, `CE4c`, `CE4e` | [Ir a Act. 4](../../ejercicios/ud04.md#act-4-openssh-sftp-chroot) |
| **Act. 5** | Pruebas con clientes CLI, gráficos y acceso vía navegador HTTPS | `CE4g`, `CE4h` | [Ir a Act. 5](../../ejercicios/ud04.md#act-5-clientes-cli-graficos-navegador) |
| **Act. 6** | Documentación técnica y guía de usuario del servicio | `CE4i` | [Ir a Act. 6](../../ejercicios/ud04.md#act-6-documentacion-transferencia) |

---

## 6. Recursos y lecturas complementarias

- [vsftpd — Referencia oficial de directivas `vsftpd.conf`](https://security.appspot.com/vsftpd/vsftpd_conf.html)
- [OpenSSH Manual Pages — `sshd_config` y `ChrootDirectory`](https://man.openbsd.org/sshd_config)
- [FileZilla Client — Documentación oficial](https://wiki.filezilla-project.org/Documentation)
- [Manual de diagnóstico de DNS, TLS y correo electrónico](../../recursos/manuales/diagnostico-dns-tls-correo.md)
- [Manual de administración de servicios con `systemd` y `journalctl`](../../recursos/manuales/systemd-journalctl-servicios.md)
