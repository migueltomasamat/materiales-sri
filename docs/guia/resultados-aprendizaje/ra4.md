---
hide:
  - navigation
---

# RA4. Administra servicios de transferencia de archivos asegurando y limitando el acceso a la información.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA4` |
| **Peso en el módulo** | **12 %** |
| **Unidad didáctica asociada** | [UD4. Servicios de transferencia de archivos (FTPS/SFTP)](../../temario/ud04/index.md) |
| **Boletín de prácticas** | [Boletín UD4](../../ejercicios/ud04.md) |
| **Número de criterios** | 9 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE4a** | Se ha establecido la utilidad y modo de operación del servicio de transferencia de archivos. | 10 % | 1,20 % |
| **CE4b** | Se han instalado y configurado servidores de transferencia de archivos. | 15 % | 1,80 % |
| **CE4c** | Se han creado usuarios y grupos para acceso remoto al servidor. | 15 % | 1,80 % |
| **CE4d** | Se ha configurado el acceso anónimo. | 10 % | 1,20 % |
| **CE4e** | Se han establecido límites en los distintos modos de acceso. | 15 % | 1,80 % |
| **CE4f** | Se ha comprobado el acceso al servidor, tanto en modo activo como en modo pasivo. | 10 % | 1,20 % |
| **CE4g** | Se han realizado pruebas con clientes en línea de comandos y con clientes en modo gráfico. | 10 % | 1,20 % |
| **CE4h** | Se ha utilizado el navegador como cliente del servicio de transferencia de archivos. | 5 % | 0,60 % |
| **CE4i** | Se ha elaborado documentación relativa a la instalación, configuración y recomendaciones de uso del servicio. | 10 % | 1,20 % |
| **Total** | **9 criterios de evaluación** | **100 %** | **12,00 %** |

---

## Rúbrica de evaluación (UD4 · Transferencia de archivos FTPS/SFTP)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue y aseguramiento de **vsftpd (FTPS explícito)** y **OpenSSH SFTP con `ChrootDirectory`** trabajados en el [Boletín UD4](../../ejercicios/ud04.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE4a** *(10 %)*<br>Utilidad y operación | Confunde FTP, FTPS y SFTP. | Describe FTP sin mencionar canales separados ni riesgos de texto plano. | Diferencia canales de control (`21`) y datos (`20`/efímeros), modos binario/ASCII y compara FTP, **FTPS** y **SFTP**. | Explica por qué FTP sin cifrar está obsoleto y cuándo elegir SFTP (un solo puerto TCP `22`) frente a FTPS o HTTP/WebDAV. | Analiza implicaciones de NAT, cortafuegos de inspección de estado y auditoría de transferencias en entornos corporativos. |
| **CE4b** *(15 %)*<br>Instalación y FTPS/SFTP | No logra levantar ni conectar al servidor. | Instala `vsftpd` en claro sin cifrado TLS ni aislamiento. | Instala y configura **vsftpd** con **FTPS explícito (TLS)** y **OpenSSH `internal-sftp`**, verificando arranque y logs. | Configura `ssl_tlsv1_2`/`ssl_tlsv1_3`, desactiva inicio de sesión en claro (`force_local_logins_ssl=YES`) y deshabilita reenvíos en SSH. | Despliega ambos servicios de forma reproducible en Linux/Docker con claves SSH Ed25519 y auditoría completa en `xferlog`/`auth.log`. |
| **CE4c** *(15 %)*<br>Usuarios y grupos | Permite acceso a `root` o los usuarios navegan libremente por `/` del sistema. | Crea usuarios pero sin enjaulamiento (`chroot`) ni restricciones de shell. | Crea usuarios y grupos dedicados (`sftpusers`/`ftpusers`) con shell `/usr/sbin/nologin` y **jaula `chroot`** funcional. | Configura correctamente propiedad `root:root` (`0755`) en el directorio raíz del `chroot` y subdirectorio de escritura por grupo. | Implementa listas blancas (`userlist_deny=NO`), autenticación por clave pública en SFTP y usuarios virtuales o compartición controlada por grupo. |
| **CE4d** *(10 %)*<br>Acceso anónimo | Permite subida anónima sin control o no logra habilitar el repositorio público. | Habilita acceso anónimo pero con permisos de escritura peligrosos. | Configura acceso anónimo de **solo lectura** a un directorio público dedicado con banner informativo y sin permisos de modificación. | Separa la configuración anónima (límite de ancho de banda y conexiones) respecto a los usuarios autenticados. | Justifica alternativas modernas al FTP anónimo (repositorio HTTPS/indexado seguro) y verifica que no hay fugas fuera de `anon_root`. |
| **CE4e** *(15 %)*<br>Límites y cuotas | No establece ningún límite de conexiones, velocidad ni almacenamiento. | Aplica una única directiva sin comprobar su efecto real. | Configura límites de clientes simultáneos (`max_clients`), conexiones por IP (`max_per_ip`), ancho de banda (`local_max_rate`/`anon_max_rate`) y timeouts. | Añade cuotas de disco (filesystem/LVM) o límites de cuota por usuario y verifica el bloqueo al superar el umbral. | Documenta pruebas cuantitativas reales (velocidad limitada en KB/s, rechazo de sesión excedente y control de espacio). |
| **CE4f** *(10 %)*<br>Modo activo y pasivo | No distingue modo activo (`PORT`) de modo pasivo (`PASV`). | Activa modo pasivo sin acotar el rango de puertos ni configurar el cortafuegos. | Configura un rango acotado de puertos pasivos (`pasv_min_port`/`pasv_max_port`), `pasv_address` y verifica transferencias en ambos modos. | Demuestra con captura `tcpdump`/cortafuegos `ufw` el comportamiento de cada modo tras NAT y por qué `PASV` evita bloqueos en el cliente. | Diagnostica fallos típicos de `425 Can't open data connection` ajustando reglas de cortafuegos y `pasv_address`. |
| **CE4g** *(10 %)*<br>Clientes CLI y gráficos | No realiza pruebas desde cliente o solo prueba `localhost` sin transferir ficheros. | Prueba únicamente un cliente sin verificar cifrado ni permisos. | Realiza subidas, descargas y listados con clientes CLI (`lftp`, `sftp`, `curl`) y gráficos (**FileZilla** / **WinSCP**) validando TLS/SSH. | Verifica explícitamente en la traza del cliente el certificado TLS/huella SSH y el confinamiento en la jaula `chroot`. | Automatiza una transferencia desatendida segura con `lftp`/`sftp -b` o `rsync -e ssh` registrando el resultado. |
| **CE4h** *(5 %)*<br>Navegador como cliente | Desconoce la situación actual del protocolo `ftp://` en navegadores modernos. | Intenta abrir `ftp://` sin explicar por qué Chrome/Firefox lo eliminaron. | Explica la retirada de `ftp://` en navegadores modernos y prueba la descarga vía **navegador** mediante portal web seguro (HTTPS/FileBrowser o proxy web-SFTP) o cliente heredado en laboratorio. | Compara la experiencia de descarga directa en navegador (HTTPS/WebDAV) frente a clientes dedicados FTPS/SFTP. | Despliega una pasarela web HTTPS sobre el mismo repositorio de archivos permitiendo acceso controlado desde cualquier navegador moderno. |
| **CE4i** *(10 %)*<br>Documentación | No documenta pasos ni recomendaciones de seguridad. | Adjunta archivos de configuración sin guía de usuario ni pruebas. | Documenta instalación, permisos `chroot`, reglas de cortafuegos, clientes recomendados y advertencias de seguridad. | Incluye matriz de usuarios/grupos/cuotas, comandos de verificación y tabla de resolución de errores (`500 OOPS`, `530`, `425`). | Redacta un manual operativo listo para entregar a usuarios finales y administradores con guía de conexión segura. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
