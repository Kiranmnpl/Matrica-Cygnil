#!/bin/bash
# Script to generate self-signed SSL certificates for development
# In production, you should use Let's Encrypt or a valid CA-signed certificate

mkdir -p certs
cd certs

# Generate a private key
openssl genrsa -out server.key 2048

# Generate Certificate Signing Request (CSR)
openssl req -new -key server.key -out server.csr -subj "/C=US/ST=State/L=City/O=Cygnil/CN=localhost"

# Generate self-signed certificate (valid for 365 days)
openssl x509 -req -days 365 -in server.csr -signkey server.key -out server.crt

# Set correct permissions
chmod 400 server.key
chmod 444 server.crt

echo "SSL certificate and key have been generated in the certs directory"
echo "Remember: This is a self-signed certificate for development use only."
echo "For production, please use a valid CA-signed certificate or Let's Encrypt."