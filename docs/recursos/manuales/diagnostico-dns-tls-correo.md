---
hide:
  - navigation
---

# Diagnóstico de DNS, TLS y correo electrónico

Administrar un servicio de red no termina al ejecutar `systemctl start`: es imprescindible verificar su respuesta real desde la red, validar el cifrado y leer los mensajes del protocolo.

## 1. Diagnóstico DNS con `dig`

```bash
# Consulta directa a un servidor concreto con salida resumida
dig @10.20.0.10 www.asir.local A +short

# Consultar registros MX, NS, TXT (SPF/DMARC) y resolución inversa (PTR)
dig @10.20.0.10 asir.local MX +noall +answer
dig @10.20.0.10 _dmarc.asir.local TXT +short
dig @10.20.0.10 -x 10.20.0.20 +short

# Trazar la delegación jerárquica desde los servidores raíz (.)
dig +trace kernel.org

# Validar DNSSEC (buscar bandera "ad" - Authenticated Data y RRSIG)
dig @1.1.1.1 cloudflare.com A +dnssec +multi
```

## 2. Puertos, sockets y captura de paquetes (`ss` y `tcpdump`)

```bash
# Listar todos los puertos TCP y UDP en escucha con el proceso propietario
sudo ss -tulnp

# Capturar intercambio DHCP (DORA) en la interfaz eth1
sudo tcpdump -i eth1 -n -v port 67 or port 68

# Capturar consultas DNS sin resolver nombres de los paquetes
sudo tcpdump -i any -n port 53
```

## 3. Verificación HTTP/HTTPS y certificados TLS (`curl` y `openssl`)

```bash
# Comprobar redirección HTTP -> HTTPS y cabeceras de seguridad
curl -I http://portal.asir.local
curl -Ik --http2 https://portal.asir.local

# Inspeccionar cadena de certificados, SAN, vigencia y versión TLS
openssl s_client -connect portal.asir.local:443 -servername portal.asir.local </dev/null \
  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName

# Verificar STARTTLS en Postfix (puerto 587) o FTPS en vsftpd (puerto 21)
openssl s_client -connect mail.asir.local:587 -starttls smtp -brief </dev/null
openssl s_client -connect ftp.asir.local:21 -starttls ftp -brief </dev/null
```

## 4. Pruebas de correo electrónico con `swaks`

`swaks` (*Swiss Army Knife for SMTP*) permite depurar entregas, autenticación SASL, STARTTLS y reglas anti-relay:

```bash
# Envío autenticado por puerto 587 con STARTTLS
swaks --to alumna@asir.local \
      --from admin@asir.local \
      --server mail.asir.local:587 \
      --tls \
      --auth LOGIN \
      --auth-user admin@asir.local \
      --header "Subject: Prueba SRI" \
      --body "Verificacion de entrega autenticada."

# Prueba de seguridad: comprobar que el servidor rechaza open relay externo (debe devolver 554/550)
swaks --to externo@ejemplo.org --from intruso@desconocido.test --server mail.asir.local:25
```

## 5. Inspección multimedia con `ffprobe`

```bash
# Inspeccionar códec, tasa de bits, frecuencia y duración de un flujo o fichero
ffprobe -v error -show_format -show_streams https://radio.asir.local/directo.opus
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,bit_rate -of default=noprint_wrappers=1 video.mp4
```

---

[:lucide-arrow-left: Volver a Manuales adicionales](index.md)
