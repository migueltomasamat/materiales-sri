---
hide:
  - navigation
---

# Laboratorio Docker para servicios de red

En **Servicios de Red e Internet (2.º ASIR)** muchos servicios (BIND9, Nginx, vsftpd, Postfix/Dovecot, Matrix/Synapse, Icecast2, MediaMTX) se pueden desplegar tanto sobre máquinas virtuales **Debian/Ubuntu** como en **contenedores reproducibles con Docker Compose**.

## 1. Red de laboratorio con direccionamiento estático

Para servicios como DNS, DHCP o correo conviene asignar IPs fijas en una red *bridge* dedicada (`10.20.0.0/24`):

```yaml
services:
  dns-primario:
    image: internetsystemsconsortium/bind9:9.20
    container_name: sri-dns-primario
    restart: unless-stopped
    volumes:
      - ./bind/named.conf:/etc/bind/named.conf:ro
      - ./bind/zones:/var/lib/bind
    ports:
      - "127.0.0.1:5353:53/udp"
      - "127.0.0.1:5353:53/tcp"
    networks:
      red_sri:
        ipv4_address: 10.20.0.10

  cliente-net:
    image: nicolaka/netshoot:latest
    container_name: sri-cliente
    command: sleep infinity
    dns:
      - 10.20.0.10
    networks:
      red_sri:
        ipv4_address: 10.20.0.50

networks:
  red_sri:
    driver: bridge
    ipam:
      config:
        - subnet: 10.20.0.0/24
          gateway: 10.20.0.1
```

## 2. Particularidades de servicios de red en contenedores

| Servicio | Particularidad en Docker | Recomendación |
| :--- | :--- | :--- |
| **DNS (BIND9)** | Puerto `53` suele estar ocupado en el host por `systemd-resolved` | Publicar en `127.0.0.1:5353:53` o consultar directamente `10.20.0.10` desde un contenedor cliente |
| **DHCP (ISC Kea)** | Usa tráfico *broadcast* en capa 2 (UDP `67`/`68`) | Usar red `macvlan` / máquina virtual en red interna aislada (nunca en la LAN del instituto) |
| **FTPS (vsftpd)** | Requiere rango acotado de puertos pasivos + `pasv_address` | Publicar `21:21` y `40000-40020:40000-40020` |
| **Correo (Postfix)** | Puerto `25` suele estar filtrado por ISPs residenciales | Probar flujo completo entre dos contenedores en la misma red privada con DNS interno |
| **WebRTC / Jitsi** | Negocia candidatos ICE UDP (`10000/udp` o `8189/udp`) | Declarar explícitamente el puerto UDP y la IP anunciada (`DOCKER_HOST_ADDRESS`) |

## 3. Comandos diarios de diagnóstico en Docker

```bash
# Levantar en segundo plano y seguir logs en vivo
docker compose up -d
docker compose logs -f --tail=100

# Ejecutar herramientas de red desde el contenedor cliente
docker exec -it sri-cliente dig @10.20.0.10 www.asir.local +short
docker exec -it sri-cliente tcpdump -i eth0 -n port 53

# Comprobar puertos escuchando y redes
docker compose ps
docker network inspect red_sri

# Reiniciar limpiamente sin borrar volúmenes
docker compose down && docker compose up -d
```

---

[:lucide-arrow-left: Volver a Manuales adicionales](index.md)
