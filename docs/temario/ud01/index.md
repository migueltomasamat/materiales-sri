---
hide:
  - navigation
---

# UD1. Servicios de resolución de nombres (DNS)

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA1. Administra servicios de resolución de nombres, analizándolos y garantizando la seguridad del servicio.](../../guia/resultados-aprendizaje/ra1.md) |
| **Peso en el módulo** | **15 %** (`CE1a`–`CE1j`) |
| **Temas clave** | Escenarios y mecanismos de resolución, espacio jerárquico DNS, BIND9, caché y *forwarders*, zonas directa/inversa, AXFR/IXFR + TSIG, DDNS, DNSSEC y DoT/DoH |
| **Boletín práctico** | [Boletín UD1 — Actividades y casos prácticos](../../ejercicios/ud01.md) |

---

## 1. Necesidad y mecanismos de resolución de nombres

Los protocolos de red de la pila TCP/IP encaminan paquetes utilizando direcciones numéricas (**IPv4** e **IPv6**), pero tanto los administradores como las aplicaciones necesitan referirse a servidores y servicios mediante nombres legibles, estables e independientes de cambios de direccionamiento.

### Escenarios donde el servicio DNS es imprescindible

- **Intranets corporativas y aulas técnicas:** decenas o cientos de servidores (`web`, `mail`, `git`, `ldap`, `impresora-aula1`) cuyas direcciones IP pueden migrar sin obligar a reconfigurar cada puesto cliente.
- **Alojamiento web multi-sitio y certificados TLS:** los *VirtualHosts* basados en nombre (`Host:` y `SNI`) y los certificados X.509 dependen de nombres FQDN válidos.
- **Correo electrónico y federación:** localizar servidores de correo (`MX`), verificar políticas antisuplantación (`SPF`, `DKIM`, `DMARC`) o descubrir servicios (`SRV`).
- **Alta disponibilidad y balanceo:** devolver múltiples direcciones o redirigir tráfico hacia nodos activos modificando registros con TTL reducido.

### Clasificación de mecanismos de resolución

| Mecanismo | Ámbito | Funcionamiento | Ventajas y limitaciones |
| :--- | :--- | :--- | :--- |
| **Espacio plano (`/etc/hosts`)** | Local al equipo | Tabla estática `IP -> nombre` en `/etc/hosts` (`C:\Windows\System32\drivers\etc\hosts`) | Inmediato y sin red, pero imposible de mantener en redes medianas o grandes |
| **Resolución en enlace local (`mDNS` / `LLMNR` / `NetBIOS`)** | Misma LAN (L2) | Multicast/broadcast (`UDP 5353` para `.local` en Avahi/Bonjour) | Sin servidor central; no escala ni atraviesa routers |
| **DNS jerárquico (RFC 1034/1035)** | LAN e Internet | Base de datos distribuida en árbol administrada por zonas delegadas (`UDP/TCP 53`) | Escalable a escala global, delegable, cacheable y extensible con DNSSEC |
| **DNS cifrado (`DoT` / `DoH` / `DoQ`)** | Transporte seguro | Encapsula consultas DNS sobre TLS (`853`), HTTPS (`443`) o QUIC (`853/udp`) | Evita espionaje y manipulación de consultas en redes no confiables |

En Linux, el orden en que el sistema consulta estos mecanismos se define en `/etc/nsswitch.conf` (habitualmente `hosts: files dns`).

---

## 2. Estructura jerárquica y proceso de resolución DNS

El espacio de nombres DNS forma un **árbol invertido** cuya raíz es el punto (`.`). Un **FQDN** (*Fully Qualified Domain Name*, p. ej. `www.asir.local.`) identifica de forma inequívoca un nodo desde la hoja hasta la raíz.

- **Servidores raíz (`.`):** 13 identidades lógicas (`a.root-servers.net` a `m.root-servers.net`) replicadas globalmente mediante *Anycast*.
- **Dominios de primer nivel (TLD):** genéricos (`.com`, `.org`, `.dev`) y geográficos (`.es`, `.eu`), además de la rama inversa especial **`in-addr.arpa`** (IPv4) e **`ip6.arpa`** (IPv6).
- **Dominio frente a zona:** un *dominio* es un subárbol lógico completo; una *zona* es la porción administrativa concreta gestionada por un servidor autoritativo (pudiendo delegar subdominios a otros servidores `NS`).

<iframe class="anatomy-embed" src="../../assets/ud01/resolucion-dns-recursiva.html" loading="lazy"></iframe>

### Resolución recursiva frente a iterativa

1. El cliente (*stub resolver*) envía una **consulta recursiva** (`RD=1`) a su servidor DNS configurado (`/etc/resolv.conf` o `systemd-resolved`).
2. Si la respuesta no está en caché, el **resolutor recursivo** realiza **consultas iterativas** siguiendo referencias (`Root` → `TLD` → `Autoritativo`) o bien delega en un **reenviador (*forwarder*)**.
3. Al recibir la respuesta final, la almacena en **caché** durante el número de segundos indicado por su **TTL** (*Time To Live*), reduciendo drásticamente la latencia y el tráfico externo.

---

## 3. Instalación y configuración de BIND9 en Linux y Docker

**BIND9** (*Berkeley Internet Name Domain*) es la implementación de referencia de DNS en sistemas UNIX/Linux y soporta roles de servidor autoritativo, caché recursiva, reenviador y firma automática DNSSEC.

```bash
sudo apt update
sudo apt install -y bind9 bind9-utils bind9-dnsutils
```

En Debian/Ubuntu la configuración se divide de forma modular en `/etc/bind/`:

- `named.conf`: archivo principal que incluye los bloques restantes.
- `named.conf.options`: directivas globales (escucha, caché, reenviadores, ACLs y validación DNSSEC).
- `named.conf.local`: declaración de zonas autoritativas propias (primarias y secundarias).

### Configuración de servidor caché y reenviador seguro (`/etc/bind/named.conf.options`)

```bind
acl "red_interna" {
    127.0.0.0/8;
    10.20.0.0/24;
    192.168.56.0/24;
};

options {
    directory "/var/cache/bind";

    listen-on port 53 { 127.0.0.1; 10.20.0.10; };
    listen-on-v6 { any; };

    // Evitar convertirse en un "open resolver" vulnerable a amplificacion DDoS
    allow-query { red_interna; };
    recursion yes;
    allow-recursion { red_interna; };

    // Reenvio hacia servidores externos (fallback a raiz si fallan)
    forwarders {
        1.1.1.1;
        9.9.9.9;
    };
    forward first;

    // Validacion DNSSEC y ocultacion de version
    dnssec-validation auto;
    version "not disclosed";
};
```

!!! warning "Seguridad crítica: nunca expongas un resolutor abierto"
    Si un servidor BIND9 acepta recursión desde `any` con acceso público, puede ser abusado en ataques de amplificación DDoS DNS. Limita siempre `allow-recursion` a tu ACL `red_interna` y separa servidores autoritativos públicos de resolutores internos.

---

## 4. Zonas autoritativas y tipos de registros DNS

Un servidor autoritativo almacena los **Resource Records (RR)** de sus zonas directas (nombre → IP/servicio) e inversas (IP → nombre mediante `PTR`).

### Principales tipos de registros

| Tipo | Función | Ejemplo |
| :---: | :--- | :--- |
| **`SOA`** | Inicio de autoridad: servidor primario, correo de contacto, número de serie y temporizadores | `@ IN SOA ns1.asir.local. admin.asir.local. (2026122201 3600 900 604800 300)` |
| **`NS`** | Servidores de nombres autoritativos de la zona | `@ IN NS ns1.asir.local.` |
| **`A` / `AAAA`** | Asocia nombre con dirección IPv4 (`A`) o IPv6 (`AAAA`) | `www IN A 10.20.0.20` |
| **`CNAME`** | Alias canónico hacia otro nombre (no puede coexistir con otros RR en la raíz `@`) | `portal IN CNAME www.asir.local.` |
| **`MX`** | Servidor de correo del dominio con prioridad (menor número = mayor prioridad) | `@ IN MX 10 mail.asir.local.` |
| **`PTR`** | Resolución inversa de dirección IP a FQDN (clave para reputación de correo) | `20 IN PTR www.asir.local.` |
| **`TXT`** | Texto arbitrario usado en políticas `SPF`, claves `DKIM`, `DMARC` y validación ACME | `@ IN TXT "v=spf1 mx -all"` |
| **`SRV` / `CAA`** | Localización de servicios (`_xmpp-client._tcp`) y autorización de CAs emisoras de TLS | `@ IN CAA 0 issue "letsencrypt.org"` |

### Ejemplo de zona directa (`/etc/bind/zones/db.asir.local`)

```bind
$TTL 3600
@       IN SOA  ns1.asir.local. hostmaster.asir.local. (
                2026122201 ; Serial (YYYYMMDDNN)
                3600       ; Refresh (1h)
                900        ; Retry (15m)
                604800     ; Expire (7d)
                300 )      ; Negative Cache TTL (5m)

; Servidores de nombres y correo
@       IN NS   ns1.asir.local.
@       IN NS   ns2.asir.local.
@       IN MX   10 mail.asir.local.

; Registros de equipos (A y AAAA)
ns1     IN A    10.20.0.10
ns2     IN A    10.20.0.11
www     IN A    10.20.0.20
www     IN AAAA fd00:20::20
mail    IN A    10.20.0.25

; Alias y politicas de texto
portal  IN CNAME www.asir.local.
webmail IN CNAME mail.asir.local.
@       IN TXT  "v=spf1 mx -all"
```

### Ejemplo de zona inversa (`/etc/bind/zones/db.0.20.10`)

```bind
$TTL 3600
@   IN SOA  ns1.asir.local. hostmaster.asir.local. (
            2026122201 3600 900 604800 300 )
@   IN NS   ns1.asir.local.
@   IN NS   ns2.asir.local.

10  IN PTR  ns1.asir.local.
11  IN PTR  ns2.asir.local.
20  IN PTR  www.asir.local.
25  IN PTR  mail.asir.local.
```

Valida siempre la sintaxis antes de recargar BIND9:

```bash
sudo named-checkconf
sudo named-checkzone asir.local /etc/bind/zones/db.asir.local
sudo named-checkzone 0.20.10.in-addr.arpa /etc/bind/zones/db.0.20.10
sudo systemctl reload named
```

---

## 5. Transferencias de zona, DNSSEC y DNS dinámico (DDNS)

Para ofrecer redundancia y tolerancia a fallos, toda zona productiva cuenta con al menos un **servidor primario** (*primary*) y uno o varios **secundarios** (*secondary*) sincronizados mediante transferencias **AXFR** (completa) o **IXFR** (incremental) sobre TCP `53`.

<iframe class="anatomy-embed" src="../../assets/ud01/transferencia-zona-dnssec.html" loading="lazy"></iframe>

### Transferencias protegidas con TSIG (`/etc/bind/named.conf.local`)

Genera una clave simétrica HMAC-SHA256 con `tsig-keygen -a hmac-sha256 xfer-key` y compártela únicamente entre primario y secundario:

```bind
key "xfer-key" {
    algorithm hmac-sha256;
    secret "REEMPLAZAR_CON_CLAVE_BASE64_GENERADA";
};

// En el servidor PRIMARIO (10.20.0.10)
zone "asir.local" {
    type primary;
    file "/var/lib/bind/db.asir.local";
    allow-transfer { key "xfer-key"; };
    also-notify { 10.20.0.11; };
    dnssec-policy default;
    inline-signing yes;
};

// En el servidor SECUNDARIO (10.20.0.11)
zone "asir.local" {
    type secondary;
    file "/var/cache/bind/db.asir.local";
    primaries { 10.20.0.10 key "xfer-key"; };
    allow-transfer { none; };
};
```

Cada vez que modifiques la zona en el primario, **incrementa el campo `Serial`** del registro `SOA` para que el secundario dispare la transferencia tras el mensaje `NOTIFY`.

### DNS en direcciones IP dinámicas (DDNS)

Existen dos escenarios complementarios cuando las direcciones IP cambian con frecuencia:

1. **DDNS externo en conexiones residenciales o sedes con IP pública dinámica:** un agente (`ddclient`, script con API de Cloudflare/DuckDNS/deSEC) detecta cambios de la IP WAN y actualiza el registro `A`/`AAAA` vía HTTPS con TTL bajo (`60`–`300` s).
2. **DDNS interno RFC 2136 (`nsupdate` + TSIG):** permite que clientes autorizados o el servidor DHCP (**ISC Kea `kea-dhcp-ddns`**) actualicen registros en BIND9 sin editar ficheros manualmente:

```bash
nsupdate -k /etc/bind/ddns.key << 'EOF'
server 10.20.0.10
zone asir.local
update delete portatil-01.asir.local A
update add portatil-01.asir.local 300 A 10.20.0.124
send
EOF
```

### Seguridad moderna: DNSSEC, DoT y DoH

- **DNSSEC** firma criptográficamente los conjuntos de registros (`RRSIG`, `DNSKEY`, `DS`) para garantizar integridad y autenticidad frente al envenenamiento de caché (*cache poisoning*). Con BIND9 moderno basta añadir `dnssec-policy default; inline-signing yes;` en la zona.
- **DoT (DNS over TLS, puerto `853`)** y **DoH (DNS over HTTPS, puerto `443`)** cifran el transporte de las consultas entre el cliente y el resolutor. BIND9 (`9.18+`/`9.20+`) soporta de forma nativa bloques `tls` con `listen-on port 853 tls ...` y `http`.

---

## 6. Verificación y diagnóstico operativo

```bash
# Comprobar resolución directa, MX, alias e inversa
dig @10.20.0.10 www.asir.local A +noall +answer
dig @10.20.0.10 asir.local MX +short
dig @10.20.0.10 portal.asir.local CNAME +short
dig @10.20.0.10 -x 10.20.0.20 +short

# Verificar caché (observar cómo desciende el TTL y Query time ~0 msec)
dig @10.20.0.10 debian.org A
sudo rndc dumpdb -cache && sudo rndc stats

# Auditar que un cliente NO autorizado no puede hacer AXFR
dig @10.20.0.10 asir.local AXFR

# Comprobar firma DNSSEC
dig @10.20.0.10 www.asir.local A +dnssec
```

---

## 7. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Escenarios, mecanismos de resolución y trazado jerárquico | `CE1a`, `CE1b`, `CE1c` | [Ir a Act. 1](../../ejercicios/ud01.md#act-1-mecanismos-jerarquia-dns) |
| **Act. 2** | Instalación de BIND9 como servidor caché y reenviador seguro | `CE1d`, `CE1e`, `CE1f` | [Ir a Act. 2](../../ejercicios/ud01.md#act-2-bind9-cache-forwarder) |
| **Act. 3** | Creación de zona directa e inversa con `MX`, `CNAME` y `TXT` | `CE1d`, `CE1g` | [Ir a Act. 3](../../ejercicios/ud01.md#act-3-zonas-registros-mx-alias) |
| **Act. 4** | Resolución en IPs dinámicas (DDNS con `nsupdate` y TSIG) | `CE1h` | [Ir a Act. 4](../../ejercicios/ud01.md#act-4-ddns-tsig) |
| **Act. 5** | Transferencias de zona AXFR/IXFR entre primario y secundario + DNSSEC | `CE1i` | [Ir a Act. 5](../../ejercicios/ud01.md#act-5-transferencia-zona-dnssec) |
| **Act. 6** | Documentación técnica reproducible del servicio DNS | `CE1j` | [Ir a Act. 6](../../ejercicios/ud01.md#act-6-documentacion-dns) |

---

## 8. Recursos y lecturas complementarias

- [BIND 9 Administrator Reference Manual (ISC)](https://bind9.readthedocs.io/)
- [Manual de diagnóstico de DNS, TLS y correo electrónico](../../recursos/manuales/diagnostico-dns-tls-correo.md)
- [Manual de laboratorio Docker para servicios de red](../../recursos/manuales/laboratorio-docker-servicios-red.md)
- [DNSViz — Auditoría visual de cadenas DNSSEC](https://dnsviz.net/)
- [RFC 1035 — Domain Names: Implementation and Specification](https://www.rfc-editor.org/rfc/rfc1035)
