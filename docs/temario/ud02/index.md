---
hide:
  - navigation
---

# UD2. Servicios de configuración automática de red (DHCP)

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA2. Administra servicios de configuración automática, identificándolos y verificando la correcta asignación de los parámetros.](../../guia/resultados-aprendizaje/ra2.md) |
| **Peso en el módulo** | **10 %** (`CE2a`–`CE2g`) |
| **Temas clave** | Configuración automática IPv4/IPv6, ciclo DORA y renovación T1/T2, ISC Kea (`kea-dhcp4`, `kea-dhcp6`), pools dinámicos, reservas estáticas MAC, opciones DHCP, DHCP Relay y SLAAC |
| **Boletín práctico** | [Boletín UD2 — Actividades y casos prácticos](../../ejercicios/ud02.md) |

---

## 1. Mecanismos automatizados de configuración de red

Asignar direcciones IP manualmente en redes con decenas o miles de dispositivos fijos y móviles (portátiles, teléfonos, máquinas virtuales, IoT) provoca errores humanos, direcciones duplicadas y altos costes de mantenimiento. Los mecanismos automatizados resuelven este problema de forma centralizada:

- **DHCPv4 (RFC 2131):** asigna temporalmente (*lease* o concesión) dirección IPv4, máscara, puerta de enlace, servidores DNS, dominio de búsqueda y decenas de opciones adicionales mediante tráfico UDP (`67` en servidor, `68` en cliente).
- **SLAAC (RFC 4862, IPv6):** autoconfiguración sin estado (*Stateless Address Autoconfiguration*) basada en mensajes *Router Advertisement (RA)* de ICMPv6; cada equipo combina el prefijo de red `/64` anunciado por el router con su identificador de interfaz.
- **DHCPv6 (RFC 8415):** permite tanto modo **sin estado** (*stateless*, cuando SLAAC asigna la IP y DHCPv6 solo entrega DNS/dominio, flag `O=1`) como **con estado** (*stateful*, control completo de concesiones e IPs, flag `M=1`) sobre UDP `547` (servidor) y `546` (cliente).

!!! info "Transición de ISC DHCPD a ISC Kea"
    El histórico servidor `isc-dhcp-server` (`dhcpd`) alcanzó el **fin de vida oficial (EOL)** por parte de ISC. En sistemas modernos Debian/Ubuntu y entornos profesionales su sucesor oficial es **ISC Kea**, con arquitectura modular (`kea-dhcp4`, `kea-dhcp6`, `kea-dhcp-ddns`), configuración en **JSON** validable, recarga en caliente y API REST.

---

## 2. Ciclo de asignación de parámetros (DORA) y concesiones

Cuando un cliente IPv4 se conecta a la red sin concesión válida, ejecuta el intercambio de cuatro mensajes conocido como **DORA**:

<iframe class="anatomy-embed" src="../../assets/ud02/proceso-dora-dhcp.html" loading="lazy"></iframe>

### Temporizadores de una concesión (*lease*)

- **`valid-lifetime` (T):** duración total de la concesión (por ejemplo, `3600` s en Wi-Fi de invitados o `86400` s en puestos de oficina).
- **`renew-timer` (`T1`, 50 % de T):** el cliente envía un `DHCPREQUEST` **unicast** al servidor original para renovar la misma IP sin interrumpir conexiones.
- **`rebind-timer` (`T2`, 87,5 % de T):** si el servidor original no responde, el cliente envía un `DHCPREQUEST` **broadcast** buscando cualquier servidor DHCP disponible en la red.
- **Agente de retransmisión (*DHCP Relay*, RFC 3046):** como los mensajes `DHCPDISCOVER` son de difusión (no atraviesan routers), el router de cada VLAN actúa como *relay* reenviando la solicitud por unicast hacia un servidor DHCP centralizado e indicando en el campo `giaddr` la subred de origen.

---

## 3. Instalación y configuración de ISC Kea (`kea-dhcp4`)

En Debian/Ubuntu instala el paquete oficial del servidor DHCPv4 de Kea:

```bash
sudo apt update
sudo apt install -y kea-dhcp4-server kea-common
```

!!! danger "Precaución en el laboratorio del centro"
    **Nunca** ejecutes un servidor DHCP conectado en modo puente (*bridged*) a la red del instituto: provocarías un servidor **DHCP no autorizado (*rogue DHCP*)** que dejaría sin conectividad a otros equipos. Utiliza siempre una **red interna aislada** entre máquinas virtuales o VLAN de laboratorio.

### Archivo de configuración `/etc/kea/kea-dhcp4.conf`

El siguiente ejemplo configura **ISC Kea** en la interfaz `enp0s8` (`10.20.0.10/24`) combinando un **pool dinámico**, **reservas estáticas por MAC** y **opciones adicionales de red**:

```json
{
  "Dhcp4": {
    "interfaces-config": {
      "interfaces": [ "enp0s8" ]
    },
    "control-socket": {
      "socket-type": "unix",
      "socket-name": "/run/kea/kea4-ctrl-socket"
    },
    "lease-database": {
      "type": "memfile",
      "persist": true,
      "name": "/var/lib/kea/kea-leases4.csv",
      "lfc-interval": 3600
    },
    "renew-timer": 1800,
    "rebind-timer": 3150,
    "valid-lifetime": 3600,
    "option-data": [
      { "name": "domain-name-servers", "data": "10.20.0.10, 10.20.0.11" },
      { "name": "domain-name", "data": "asir.local" },
      { "name": "domain-search", "data": "asir.local, lab.asir.local" },
      { "name": "ntp-servers", "data": "10.20.0.10" }
    ],
    "subnet4": [
      {
        "id": 1,
        "subnet": "10.20.0.0/24",
        "pools": [
          { "pool": "10.20.0.100 - 10.20.0.200" }
        ],
        "option-data": [
          { "name": "routers", "data": "10.20.0.1" }
        ],
        "reservations": [
          {
            "hw-address": "08:00:27:aa:bb:01",
            "ip-address": "10.20.0.20",
            "hostname": "www"
          },
          {
            "hw-address": "08:00:27:aa:bb:02",
            "ip-address": "10.20.0.30",
            "hostname": "impresora-aula",
            "option-data": [
              { "name": "domain-name-servers", "data": "10.20.0.10" }
            ]
          }
        ]
      }
    ],
    "loggers": [
      {
        "name": "kea-dhcp4",
        "output_options": [
          { "output": "/var/log/kea/kea-dhcp4.log" }
        ],
        "severity": "INFO"
      }
    ]
  }
}
```

Antes de iniciar o recargar Kea, valida siempre la sintaxis JSON y semántica DHCP:

```bash
sudo kea-dhcp4 -t /etc/kea/kea-dhcp4.conf
sudo systemctl enable --now kea-dhcp4-server
sudo systemctl status kea-dhcp4-server
```

---

## 4. Asignaciones, opciones adicionales y convivencia con IPv6

<iframe class="anatomy-embed" src="../../assets/ud02/asignacion-kea-ipv6.html" loading="lazy"></iframe>

### Tipos de asignación en ISC Kea

- **Dinámica (por *pool*):** cualquier cliente no reservado recibe una dirección libre del rango `10.20.0.100`–`10.20.0.200` durante `valid-lifetime`.
- **Estática (reservas por `hw-address` o `client-id`):** equipos críticos (servidores, puntos de acceso, impresoras) reciben siempre la misma dirección fija fuera del rango dinámico (`10.20.0.20`, `10.20.0.30`) sin riesgo de colisión.
- **Clasificación de clientes (`client-classes`):** permite aplicar opciones distintas según el identificador del cliente (por ejemplo, teléfonos VoIP, clientes PXE de arranque en red o subredes invitadas).

### Opciones DHCP habituales en administración ASIR

| Código | Nombre en ISC Kea | Finalidad práctica |
| :---: | :--- | :--- |
| `3` | `routers` | Puerta de enlace por defecto de la subred |
| `6` | `domain-name-servers` | Servidores DNS primarios y secundarios |
| `15` | `domain-name` | Dominio por defecto del cliente |
| `42` | `ntp-servers` | Servidores de sincronización horaria NTP (crucial para TLS/Kerberos) |
| `66` / `67` | `tftp-server-name` / `boot-file-name` | Arranque en red **PXE** para despliegue desatendido de sistemas operativos |
| `119` | `domain-search` | Lista de sufijos de búsqueda DNS |
| `121` | `classless-static-route` | Rutas estáticas adicionales hacia redes internas |

### Ejemplo de configuración IPv6 con `kea-dhcp6` (`/etc/kea/kea-dhcp6.conf`)

```json
{
  "Dhcp6": {
    "interfaces-config": { "interfaces": [ "enp0s8" ] },
    "lease-database": {
      "type": "memfile",
      "persist": true,
      "name": "/var/lib/kea/kea-leases6.csv"
    },
    "preferred-lifetime": 3000,
    "valid-lifetime": 4000,
    "subnet6": [
      {
        "id": 1,
        "subnet": "fd00:20::/64",
        "pools": [ { "pool": "fd00:20::1000 - fd00:20::2000" } ],
        "option-data": [
          { "name": "dns-servers", "data": "fd00:20::10" },
          { "name": "domain-search", "data": "asir.local" }
        ]
      }
    ]
  }
}
```

---

## 5. Verificación, clientes y seguridad en la red

### Verificación en el servidor y en el cliente

```bash
# En el servidor: consultar concesiones activas en disco y puertos en escucha
cat /var/lib/kea/kea-leases4.csv
sudo ss -ulnp | grep -E ':(67|547)\b'

# Capturar un intercambio DORA completo
sudo tcpdump -i enp0s8 -n -v port 67 or port 68

# En un cliente Linux: liberar y solicitar nueva concesión
sudo dhclient -r enp0s8 && sudo dhclient -v enp0s8
ip -brief addr show enp0s8
ip route show
resolvectl status
```

### Seguridad contra servidores DHCP no autorizados

Dado que DHCPv4 no incluye autenticación nativa en redes locales, un atacante podría levantar un servidor falso (*rogue DHCP*) para convertirse en *Man-in-the-Middle* (entregando su propia IP como puerta de enlace y DNS). La defensa estándar en infraestructura corporativa consiste en habilitar **DHCP Snooping** en los switches gestionables (marcando solo el puerto del servidor legítimo como *trusted*) y limitar la tasa de peticiones para frenar ataques de agotamiento de pool (*DHCP starvation*).

---

## 6. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Mecanismos automáticos (DHCPv4/DHCPv6/SLAAC) y análisis DORA | `CE2a`, `CE2b` | [Ir a Act. 1](../../ejercicios/ud02.md#act-1-mecanismos-dora-captura) |
| **Act. 2** | Instalación de ISC Kea y configuración básica de subred | `CE2c`, `CE2d` | [Ir a Act. 2](../../ejercicios/ud02.md#act-2-instalacion-kea-basica) |
| **Act. 3** | Asignaciones dinámicas, reservas estáticas por MAC y `kea-leases4.csv` | `CE2d`, `CE2e` | [Ir a Act. 3](../../ejercicios/ud02.md#act-3-pools-reservas-mac) |
| **Act. 4** | Integración de opciones adicionales (`NTP`, `domain-search`, PXE) e IPv6 | `CE2f` | [Ir a Act. 4](../../ejercicios/ud02.md#act-4-opciones-adicionales-ipv6) |
| **Act. 5** | Documentación de explotación y plan de direccionamiento | `CE2g` | [Ir a Act. 5](../../ejercicios/ud02.md#act-5-documentacion-dhcp) |

---

## 7. Recursos y lecturas complementarias

- [ISC Kea Administrator Reference Manual](https://kea.readthedocs.io/)
- [RFC 2131 — Dynamic Host Configuration Protocol (DHCPv4)](https://www.rfc-editor.org/rfc/rfc2131)
- [RFC 8415 — Dynamic Host Configuration Protocol for IPv6 (DHCPv6)](https://www.rfc-editor.org/rfc/rfc8415)
- [Manual de administración de servicios con `systemd` y `journalctl`](../../recursos/manuales/systemd-journalctl-servicios.md)
- [Manual de diagnóstico de DNS, TLS y correo electrónico](../../recursos/manuales/diagnostico-dns-tls-correo.md)
