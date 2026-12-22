---
hide:
  - navigation
---

# RA1. Administra servicios de resolución de nombres, analizándolos y garantizando la seguridad del servicio.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA1` |
| **Peso en el módulo** | **15 %** |
| **Unidad didáctica asociada** | [UD1. Servicios de resolución de nombres (DNS)](../../temario/ud01/index.md) |
| **Boletín de prácticas** | [Boletín UD1](../../ejercicios/ud01.md) |
| **Número de criterios** | 10 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE1a** | Se han identificado y descrito escenarios en los que surge la necesidad de un servicio de resolución de nombres. | 8 % | 1,20 % |
| **CE1b** | Se han clasificado los principales mecanismos de resolución de nombres. | 8 % | 1,20 % |
| **CE1c** | Se ha descrito la estructura, nomenclatura y funcionalidad de los sistemas de nombres jerárquicos. | 8 % | 1,20 % |
| **CE1d** | Se han instalado y configurado servicios jerárquicos de resolución de nombres. | 14 % | 2,10 % |
| **CE1e** | Se ha preparado el servicio para reenviar consultas de recursos externos a otro servidor de nombres. | 10 % | 1,50 % |
| **CE1f** | Se ha preparado el servicio para almacenar y distribuir las respuestas procedentes de otros servidores. | 10 % | 1,50 % |
| **CE1g** | Se han añadido registros de nombres correspondientes a una zona nueva, con opciones relativas a servidores de correo y alias. | 12 % | 1,80 % |
| **CE1h** | Se han implementado soluciones de servidores de nombres en direcciones «ip» dinámicas. | 10 % | 1,50 % |
| **CE1i** | Se han realizado transferencias de zona entre dos o más servidores. | 12 % | 1,80 % |
| **CE1j** | Se han documentado los procedimientos de instalación y configuración. | 8 % | 1,20 % |
| **Total** | **10 criterios de evaluación** | **100 %** | **15,00 %** |

---

## Rúbrica de evaluación (UD1 · Resolución de nombres DNS)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue y verificación de **BIND9**, zonas primarias/secundarias, DDNS, DNSSEC y DoT/DoH trabajados en el [Boletín UD1](../../ejercicios/ud01.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE1a** *(8 %)*<br>Escenarios DNS | No explica por qué es necesaria la resolución de nombres. | Menciona traducir IP a nombre sin ejemplos reales. | Identifica escenarios corporativos y de Internet que requieren resolución de nombres centralizada. | Relaciona DNS con servicios dependientes (HTTP VirtualHosts, MX de correo, balanceo y alta disponibilidad). | Evalúa arquitecturas DNS internas (Split-Horizon), privadas y públicas justificando latencia y resiliencia. |
| **CE1b** *(8 %)*<br>Mecanismos de resolución | Confunde `/etc/hosts` con DNS. | Nombra `/etc/hosts` y DNS pero sin comparar escalabilidad ni orden de resolución. | Clasifica resolución plana (`/etc/hosts`, mDNS/NetBIOS) frente a jerárquica (DNS) y explica `nsswitch.conf`. | Contrasta resolución recursiva e iterativa y el papel de los resolutores *stub* y caché. | Analiza además transporte cifrado (**DoT/DoH/DoQ**) y mecanismos modernos como `systemd-resolved`. |
| **CE1c** *(8 %)*<br>Estructura jerárquica | Desconoce el árbol DNS, los TLD y el concepto de FQDN. | Identifica TLD pero confunde zonas con dominios o delegaciones. | Describe servidores raíz (`.`), TLD, subdominios, FQDN y delegación entre zonas autoritativas. | Explica la relación entre zonas directas e inversas (`in-addr.arpa` / `ip6.arpa`) y los tiempos del registro `SOA`. | Traza una resolución completa con `dig +trace` interpretando respuestas autoritativas, referencias NS y pegamentos (*glue records*). |
| **CE1d** *(14 %)*<br>Instalación BIND9 | No logra instalar ni iniciar `named` sin errores. | Instala BIND9 pero con errores de sintaxis en `named.conf`. | Instala y configura BIND9 verificando sintaxis con `named-checkconf` y `named-checkzone`. | Aplica ACLs de red local, escucha controlada y aislamiento (`chroot`/contenedor) comprobando logs. | Endurece BIND9 con validación **DNSSEC** (`dnssec-validation auto`), ocultación de versión y control de tasa (`rate-limit`). |
| **CE1e** *(10 %)*<br>Reenvío de consultas | No configura reenviadores o bloquea consultas externas. | Añade `forwarders` sin restringir `allow-recursion` (riesgo de *open resolver*). | Configura `forwarders` y `forward first/only` permitiendo recursión solo a redes autorizadas. | Combina zonas locales autoritativas con reenvío externo y políticas `forwarders` por zona. | Implementa reenvío cifrado sobre TLS (**DoT**) hacia resolutores upstream y verifica el tráfico con `dig`/`tcpdump`. |
| **CE1f** *(10 %)*<br>Caché y distribución | No comprende el papel de la caché ni del TTL. | Habilita caché sin comprobar el descenso del TTL ni el rendimiento. | Configura el servidor como caché local y verifica con `dig` respuestas cacheadas y tiempo de respuesta. | Inspecciona y purga la caché con `rndc dumpdb -cache` / `rndc flush`, ajustando TTL negativos (`SOA`). | Optimiza caché, *prefetch* y demuestra con métricas reales la reducción de latencia y consultas salientes. |
| **CE1g** *(12 %)*<br>Registros de zona | La zona no carga o faltan registros `SOA`/`NS`. | Crea solo registros `A` con errores de punto final en FQDN. | Crea zona directa e inversa con `SOA`, `NS`, `A`, `AAAA`, `CNAME`, `MX`, `PTR` y `TXT` validados. | Añade registros `SRV`, `CAA` y políticas `SPF`/`DMARC` respetando las restricciones de `CNAME` y prioridades `MX`. | Firma la zona con **DNSSEC** (`dnssec-policy default`), verifica `RRSIG`/`DNSKEY` y comprueba la respuesta con `dig +dnssec`. |
| **CE1h** *(10 %)*<br>IPs dinámicas (DDNS) | No implementa ni explica DNS dinámico. | Explica DDNS teóricamente sin realizar actualización funcional. | Implementa actualización dinámica de registros DNS (DDNS externo o `nsupdate` sobre BIND9) verificando el cambio de IP. | Autentica las actualizaciones dinámicas con clave **TSIG** y políticas `update-policy` restrictivas. | Automatiza la actualización segura de registros A/AAAA ante cambios de IP integrando cliente/DHCP y verificación automática. |
| **CE1i** *(12 %)*<br>Transferencias de zona | No consigue sincronizar secundario con primario. | Permite `allow-transfer { any; }` exponiendo la zona completa. | Configura primario y secundario realizando transferencias **AXFR/IXFR** restringidas por IP y actualizando el número de serie `SOA`. | Protege las transferencias con clave compartida **TSIG** y verifica notificaciones `NOTIFY` inmediatas. | Demuestra alta disponibilidad y conmutación entre primario y secundario auditando el bloqueo de `dig axfr` desde clientes no autorizados. |
| **CE1j** *(8 %)*<br>Documentación | No documenta pasos ni archivos de zona. | Entrega capturas aisladas sin comandos ni configuración. | Documenta instalación, ficheros de configuración, comandos `dig`/`named-checkzone` y pruebas realizadas. | Incluye esquema de zonas, tabla de registros, políticas de seguridad y resolución de fallos (`SERVFAIL`/`NXDOMAIN`). | Redacta una guía técnica reproducible y versionada en Git que permite reconstruir el laboratorio completo en minutos. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
