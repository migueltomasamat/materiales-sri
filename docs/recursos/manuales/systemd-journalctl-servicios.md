---
hide:
  - navigation
---

# Administración de servicios con `systemd` y `journalctl`

En distribuciones modernas (**Debian 12/13**, **Ubuntu 24.04/26.04 LTS**), todos los demonios de red estudiados en SRI se gestionan mediante unidades de **`systemd`** y registran sus eventos en **`systemd-journald`**.

## 1. Regla de oro antes de recargar un servicio

Nunca reinicies un servicio en producción sin comprobar primero la sintaxis de sus archivos de configuración:

| Servicio | Comando de validación de sintaxis | Unidad `systemd` |
| :--- | :--- | :--- |
| **BIND9** | `sudo named-checkconf && sudo named-checkzone asir.local /etc/bind/db.asir.local` | `named.service` |
| **ISC Kea** | `sudo kea-dhcp4 -t /etc/kea/kea-dhcp4.conf` | `isc-kea-dhcp4-server.service` |
| **Nginx** | `sudo nginx -t` | `nginx.service` |
| **Apache 2.4** | `sudo apache2ctl configtest` | `apache2.service` |
| **OpenSSH** | `sudo sshd -t` | `ssh.service` |
| **Postfix** | `sudo postfix check` | `postfix.service` |
| **Dovecot** | `sudo doveconf -n` | `dovecot.service` |
| **Icecast2** | `xmllint --noout /etc/icecast2/icecast.xml` | `icecast2.service` |

## 2. Control del ciclo de vida de servicios

```bash
# Habilitar en arranque e iniciar inmediatamente
sudo systemctl enable --now nginx

# Recargar configuración sin cortar conexiones activas (preferible a restart)
sudo systemctl reload nginx

# Comprobar estado detallado y últimos eventos
sudo systemctl status postfix --no-pager

# Listar servicios fallidos en el sistema
systemctl --failed
```

## 3. Consulta eficiente de registros con `journalctl`

```bash
# Seguir en tiempo real el log de un servicio concreto
sudo journalctl -u named -f

# Filtrar por ventana temporal y prioridad (err, warning, info)
sudo journalctl -u isc-kea-dhcp4-server --since "30 minutes ago" -p warning

# Consultar eventos del arranque actual para dos servicios relacionados
sudo journalctl -b -u postfix -u dovecot --no-pager -n 60
```

## 4. Endurecimiento de unidades con *drop-in overrides*

En lugar de editar `/lib/systemd/system/<servicio>.service` (que se sobrescribe al actualizar paquetes), crea un *override* limpio con `sudo systemctl edit <servicio>`:

```ini
[Service]
Restart=on-failure
RestartSec=5s
NoNewPrivileges=true
ProtectSystem=strict
PrivateTmp=true
```

Aplica y comprueba el nivel de aislamiento con `systemd-analyze security <servicio>`.

---

[:lucide-arrow-left: Volver a Manuales adicionales](index.md)
