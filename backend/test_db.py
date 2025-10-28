# test_db.py
import sqlite3
conn = sqlite3.connect("contacts.db")
cur = conn.cursor()
cur.execute("SELECT * FROM contacts ORDER BY submitted_at DESC LIMIT 5")
print(cur.fetchall())