import requests
import json

url = "http://localhost:8000/contact"
payload = {
    "first_name": "John",
    "second_name": "Doe",
    "email": "test@example.com",
    "phone": "1234567890",
    "service": "Penetration Testing",
    "message": "Hello"
}
headers = {"Content-Type": "application/json"}
print("Submitted form data:", json.dumps(payload, indent=2))

response = requests.post(url, json=payload, headers=headers)
print(response.text)