import os
import re
import json
import ssl
import sqlite3
import logging
from datetime import datetime
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse, parse_qs
from email.message import EmailMessage
import smtplib

PORT = int(os.environ.get("PORT", "8000"))
CORS_ORIGIN = os.environ.get("CORS_ORIGIN", "*")
ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "")
ADMIN_PHONE = os.environ.get("ADMIN_PHONE", "")
SMTP_SERVER = os.environ.get("SMTP_SERVER", "smtp.example.com")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
SMTP_USERNAME = os.environ.get("SMTP_USERNAME", "")
SMTP_PASSWORD = os.environ.get("SMTP_PASSWORD", "")
FROM_EMAIL = os.environ.get("FROM_EMAIL", SMTP_USERNAME or "no-reply@example.com")
SMS_GATEWAY_DOMAIN = os.environ.get("SMS_GATEWAY_DOMAIN", "")
DB_PATH = os.environ.get("DB_PATH", "contacts.db")  # Single database for contacts and items
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")

# Initialize SQLite database for contacts and items
def init_db():
    try:
        with sqlite3.connect(DB_PATH) as conn:
            cursor = conn.cursor()
            # Create contacts table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS contacts (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    first_name TEXT,
                    second_name TEXT,
                    email TEXT NOT NULL,
                    phone TEXT NOT NULL,
                    service TEXT,
                    message TEXT,
                    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            # Create items table for search
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS items (
                    id INTEGER PRIMARY KEY,
                    name TEXT NOT NULL,
                    type TEXT NOT NULL
                )
            """)

            cursor.execute("SELECT COUNT(*) FROM items")
            if cursor.fetchone()[0] == 0:
                initial_items = [
                    (1, "Penetration Testing", "service"),
                    (2, "Vulnerability Assessment", "service"),
                    (3, "Red Teaming", "service"),
                    (4, "Application Security Testing (AST)", "service"),
                    (5, "Secure Code Review", "service"),
                    (6, "Social Engineering Simulation", "service"),
                    (7, "Bug Bounty Program", "service"),
                    (8, "Threat Hunting", "service"),
                    (9, "Security Awareness Training", "service"),
                    (101, "Psychy Linux OS", "product"),
                    (102, "Psychy Browser", "product"),
                    (103, "Psychy Shell IDE", "product"),
                    (104, "Cygnil", "product"),
                ]
                cursor.executemany("INSERT INTO items (id, name, type) VALUES (?, ?, ?)", initial_items)
            conn.commit()
            logging.info("Database initialized at %s", DB_PATH)
    except sqlite3.Error as e:
        logging.error("Failed to initialize database: %s", e)
        raise

# Call init_db at startup
init_db()

def normalize(s: str) -> str:
    return (s or "").strip().lower()

def send_email(to_addr: str, subject: str, body: str) -> None:
    if not SMTP_USERNAME or not SMTP_PASSWORD:
        raise RuntimeError("SMTP_USERNAME and SMTP_PASSWORD must be set to send email")
    msg = EmailMessage()
    msg["From"] = FROM_EMAIL
    msg["To"] = to_addr
    msg["Subject"] = subject
    msg.set_content(body)

    if SMTP_PORT == 465:
        ctx = ssl.create_default_context()
        with smtplib.SMTP_SSL(SMTP_SERVER, SMTP_PORT, context=ctx) as smtp:
            smtp.login(SMTP_USERNAME, SMTP_PASSWORD)
            smtp.send_message(msg)
    else:
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as smtp:
            smtp.ehlo()
            smtp.starttls(context=ssl.create_default_context())
            smtp.login(SMTP_USERNAME, SMTP_PASSWORD)
            smtp.send_message(msg)

def send_sms_via_gateway(phone: str, body: str) -> None:
    if not SMS_GATEWAY_DOMAIN:
        raise RuntimeError("SMS_GATEWAY_DOMAIN not configured")
    digits = re.sub(r"[^\d]", "", phone or "")
    if not digits:
        raise ValueError("invalid phone number")
    to_addr = f"{digits}@{SMS_GATEWAY_DOMAIN}"
    send_email(to_addr, "Matrica SMS", body)

class MatricaHandler(BaseHTTPRequestHandler):
    def _set_cors(self, status=200, content_type="application/json"):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Access-Control-Allow-Origin", CORS_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_OPTIONS(self):
        self._set_cors(200, "text/plain")

    def do_GET(self):
        parsed = urlparse(self.path)
        # Return contacts DB for debugging/inspection
        if parsed.path == "/contacts":
            try:
                with sqlite3.connect(DB_PATH) as conn:
                    conn.row_factory = sqlite3.Row
                    cursor = conn.cursor()
                    cursor.execute("SELECT id, first_name, second_name, email, phone, service, message, submitted_at FROM contacts ORDER BY submitted_at DESC LIMIT 200")
                    rows = [dict(r) for r in cursor.fetchall()]
            except sqlite3.Error as e:
                logging.error("Failed to read contacts: %s", e)
                self._set_cors(500)
                self.wfile.write(json.dumps({"status": "error", "detail": str(e)}).encode("utf-8"))
                return

            self._set_cors(200)
            self.wfile.write(json.dumps({"contacts": rows}).encode("utf-8"))
            return

        # Fallback: search endpoint
        if parsed.path != "/search":
            self._set_cors(404)
            self.wfile.write(json.dumps({"error": "not found"}).encode("utf-8"))
            return

        qs = parse_qs(parsed.query)
        q = normalize(qs.get("q", [""])[0])
        logging.info("Search query: %s", q)

        try:
            with sqlite3.connect(DB_PATH) as conn:
                conn.row_factory = sqlite3.Row  # Return rows as dictionaries
                cursor = conn.cursor()
                if not q:
                    cursor.execute("SELECT id, name, type FROM items LIMIT 10")
                    results = [dict(row) for row in cursor.fetchall()]
                else:
                    tokens = [t for t in q.split() if t]
                    # Construct SQL query for case-insensitive search
                    query = "SELECT id, name, type FROM items WHERE LOWER(name) LIKE ?"
                    params = [f"%{q}%"]
                    if tokens:
                        query += " OR " + " AND ".join(["LOWER(name) LIKE ?" for _ in tokens])
                        params.extend(f"%{t}%" for t in tokens)
                    query += " LIMIT 20"
                    cursor.execute(query, params)
                    results = [dict(row) for row in cursor.fetchall()]
        except sqlite3.Error as e:
            logging.error("Search query failed: %s", e)
            self._set_cors(500)
            self.wfile.write(json.dumps({"status": "error", "detail": str(e)}).encode("utf-8"))
            return

        self._set_cors(200)
        self.wfile.write(json.dumps({"results": results}).encode("utf-8"))

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path not in ("/submit", "/contact"):
            self._set_cors(404)
            self.wfile.write(json.dumps({"error": "not found"}).encode("utf-8"))
            return
     
        content_length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(content_length) if content_length else b""
        content_type = self.headers.get("Content-Type", "")

        try:
            if "application/json" in content_type:
                payload = json.loads(raw.decode("utf-8") or "{}")
                form = {
                    "first_name": payload.get("first_name", "") or payload.get("firstName", ""),
                    "second_name": payload.get("second_name", "") or payload.get("secondName", ""),
                    "email": payload.get("email", ""),
                    "phone": payload.get("phone", ""),
                    "service": payload.get("service", "") or payload.get("service_products", ""),
                    "message": payload.get("message", ""),
                }
            else:
                params = parse_qs(raw.decode("utf-8"))
                form = {
                    "first_name": params.get("first_name", params.get("firstName", [""]))[0],
                    "second_name": params.get("second_name", params.get("secondName", [""]))[0],
                    "email": params.get("email", [""])[0],
                    "phone": params.get("phone", [""])[0],
                    "service": params.get("service", params.get("service_products", [""]))[0],
                    "message": params.get("message", [""])[0],
                }

            if not form["email"] or not form["phone"]:
                raise ValueError("email and phone are required")

            # Store form data in SQLite database
            try:
                with sqlite3.connect(DB_PATH) as conn:
                    cursor = conn.cursor()
                    cursor.execute("""
                        INSERT INTO contacts (first_name, second_name, email, phone, service, message)
                        VALUES (?, ?, ?, ?, ?, ?)
                    """, (
                        form["first_name"],
                        form["second_name"],
                        form["email"],
                        form["phone"],
                        form["service"],
                        form["message"]
                   ))
                    conn.commit()
                    logging.info("Stored form submission in database for %s", form["email"])
            except sqlite3.Error as e:
                logging.error("Failed to store form submission: %s", e)
                raise 

            admin_body = (
                f"New contact form submission\n\n"
                f"Name: {form['first_name']} {form['second_name']}\n"
                f"Email: {form['email']}\n"
                f"Phone: {form['phone']}\n"
                f"Service/Product: {form['service']}\n\n"
                f"Message:\n{form['message']}\n"
            )

            user_body = (
                f"Hi {form['first_name'] or 'there'},\n\n"
                f"Thanks for contacting Matrica about {form['service'] or 'your request'}.\n"
                f"We received your message and will get back to you shortly.\n\n"
                f"Your message:\n{form['message']}\n\n"
                f"— Matrica Networks"
            )

            # Send admin email and SMS (best-effort; don't fail the request if email/SMS not configured)
            if ADMIN_EMAIL:
                if SMTP_USERNAME and SMTP_PASSWORD:
                    try:
                        logging.info("Sending admin email to %s", ADMIN_EMAIL)
                        send_email(ADMIN_EMAIL, "New Contact Form Submission", admin_body)
                    except Exception as e:
                        logging.warning("Failed to send admin email: %s", e)
                else:
                    logging.info("SMTP not configured; skipping admin email")

            if SMS_GATEWAY_DOMAIN and ADMIN_PHONE:
                try:
                    logging.info("Sending admin SMS to %s", ADMIN_PHONE)
                    send_sms_via_gateway(
                        ADMIN_PHONE,
                        f"New submission: {form['first_name']} {form['second_name']} ({form['email']}, {form['phone']}) re: {form['service'] or 'services'} - {form['message'][:100]}"
                    )
                except Exception as sms_err:
                    logging.warning("Failed to send admin SMS: %s", sms_err)

            # Confirmation email to user (best-effort)
            if SMTP_USERNAME and SMTP_PASSWORD:
                try:
                    logging.info("Sending confirmation email to %s", form["email"])
                    send_email(form["email"], "Thanks for contacting Matrica", user_body)
                except Exception as e:
                    logging.warning("Failed to send confirmation email: %s", e)
            else:
                logging.info("SMTP not configured; skipping confirmation email to user")

            self._set_cors(200)
            self.wfile.write(
                json.dumps({"status": "success", "message": "notification sent"}).encode("utf-8")
            )
        except Exception as exc:
            logging.exception("Error handling submission")
            self._set_cors(500)
            self.wfile.write(
                json.dumps({"status": "error", "detail": str(exc)}).encode("utf-8")
            )
        
def run_server():
    server_address = ("", PORT)
    logging.info("Starting Matrica server on port %s", PORT)
    httpd = HTTPServer(server_address, MatricaHandler)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        logging.info("Shutting down")
        httpd.server_close()

if __name__ == "__main__":
    run_server()
