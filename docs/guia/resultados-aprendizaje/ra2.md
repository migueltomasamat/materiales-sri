---
hide:
  - navigation
---

# RA2. Administra servicios de configuración automática, identificándolos y verificando la correcta asignación de los parámetros.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA2` |
| **Peso en el módulo** | **10 %** |
| **Unidad didáctica asociada** | [UD2. Servicios de configuración automática de red (DHCP)](../../temario/ud02/index.md) |
| **Boletín de prácticas** | [Boletín UD2](../../ejercicios/ud02.md) |
| **Número de criterios** | 7 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE2a** | Se han reconocido los mecanismos automatizados de configuración de los parámetros de red y las ventajas que proporcionan. | 10 % | 1,00 % |
| **CE2b** | Se han ilustrado los procedimientos y pautas que intervienen en una solicitud de configuración de los parámetros de red. | 12 % | 1,20 % |
| **CE2c** | Se han instalado servidores de configuración de los parámetros de red. | 16 % | 1,60 % |
| **CE2d** | Se ha preparado el servicio para asignar la configuración básica a los equipos de una red local. | 18 % | 1,80 % |
| **CE2e** | Se han configurado asignaciones estáticas y dinámicas. | 18 % | 1,80 % |
| **CE2f** | Se han integrado en el servicio opciones adicionales de configuración. | 14 % | 1,40 % |
| **CE2g** | Se han documentado los procedimientos realizados. | 12 % | 1,20 % |
| **Total** | **7 criterios de evaluación** | **100 %** | **10,00 %** |

---

## Rúbrica de evaluación (UD2 · Configuración automática DHCP)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue y verificación de **ISC Kea** (`kea-dhcp4`, `kea-dhcp6`), ciclo DORA, reservas por MAC, opciones DHCP y convivencia con **SLAAC** trabajados en el [Boletín UD2](../../ejercicios/ud02.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE2a** *(10 %)*<br>Mecanismos y ventajas | No distingue configuración manual de automática. | Menciona DHCP pero omite ventajas operativas o alternativas IPv6. | Reconoce DHCPv4, DHCPv6 y SLAAC explicando sus ventajas frente al direccionamiento manual. | Compara DHCPv6 *stateful*, *stateless* y SLAAC según los flags `M` y `O` de Router Advertisement. | Justifica la arquitectura de direccionamiento óptima para redes segmentadas en VLAN con alta movilidad de equipos. |
| **CE2b** *(12 %)*<br>Procedimiento DORA | Confunde el orden o la función de los mensajes DHCP. | Nombra DORA sin detallar puertos, difusión ni tiempos de concesión. | Ilustra el intercambio completo **Discover → Offer → Request → Acknowledge**, puertos UDP `67/68` y renovación `T1/T2`. | Captura y analiza un intercambio DORA real con `tcpdump`/Wireshark identificando `xid`, `yiaddr` y opciones. | Analiza escenarios avanzados: `DHCPNAK`, `DHCPRELEASE`, detección de conflictos y reenvío entre subredes con **DHCP Relay**. |
| **CE2c** *(16 %)*<br>Instalación ISC Kea | No logra instalar ni iniciar `kea-dhcp4`. | Instala el paquete pero con JSON inválido o interfaz mal vinculada. | Instala **ISC Kea** (`kea-dhcp4`), valida el archivo con `kea-dhcp4 -t` y arranca el servicio sin errores. | Configura además `kea-dhcp6` o despliegue en contenedor con persistencia de concesiones (`memfile`) y logs estructurados. | Integra alta disponibilidad o API de control (`kea-ctrl-agent`) y verifica el estado del demonio con `systemctl` y `ss`. |
| **CE2d** *(18 %)*<br>Configuración básica | El cliente no recibe IP o recibe dirección APIPA (`169.254.x.x`). | Asigna IP pero sin puerta de enlace o sin DNS funcional. | Asigna IP, máscara, puerta de enlace (`routers`), DNS (`domain-name-servers`) y tiempos de concesión (`valid-lifetime`) a clientes reales. | Verifica la concesión en clientes Linux/Windows (`ip a`, `dhclient`, archivo `kea-leases4.csv`) y ajusta tiempos `renew`/`rebind`. | Gestiona múltiples subredes (`subnet4`) y valida el enrutamiento y resolución DNS completos desde los clientes. |
| **CE2e** *(18 %)*<br>Estáticas y dinámicas | No diferencia pools dinámicos de reservas estáticas. | Configura un pool dinámico pero falla al fijar IP por dirección MAC. | Configura pools dinámicos y reservas estáticas (`reservations` por `hw-address`) fuera o dentro del rango sin conflictos. | Aplica `client-classes` para diferenciar políticas según fabricante/tipo de equipo y evita solapamientos. | Combina reservas estáticas, múltiples rangos dinámicos y actualización DDNS automática (`kea-dhcp-ddns`) con BIND9. |
| **CE2f** *(14 %)*<br>Opciones adicionales | No integra ninguna opción más allá de IP y máscara. | Añade una opción sin verificar que el cliente la recibe correctamente. | Configura opciones adicionales (`domain-name`, `domain-search`, `ntp-servers`, rutas estáticas o `tftp-server-name`/PXE). | Verifica la entrega de las opciones en la captura de red o en el cliente (`nmcli` / `dhcpcd`). | Personaliza opciones por subred o reserva específica (p. ej. arranque PXE `boot-file-name` o WPAD) y contempla mitigación contra *rogue DHCP* (DHCP Snooping). |
| **CE2g** *(12 %)*<br>Documentación | No documenta la configuración ni las pruebas. | Entrega el JSON sin explicar subredes, rangos ni verificaciones. | Documenta instalación, topología, archivo de configuración, concesiones obtenidas y comandos de comprobación. | Incluye tabla de direccionamiento (pools, reservas MAC, exclusiones), capturas de tráfico y resolución de incidencias. | Elabora documentación de explotación versionada en Git lista para auditar y replicar la red completa. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
