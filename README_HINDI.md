# MIC Member 2 – Django Backend

Yeh Member 2 ka backend starter project hai: Django + Django REST Framework + MySQL.

## 1. MySQL database banao
MySQL Workbench ya MySQL command line mein:
```sql
CREATE DATABASE mic_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## 2. Project setup (Windows VS Code terminal)
Project folder open karo, phir:
```bash
python -m venv venv
venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
```

`.env.example` ki copy bana kar uska naam `.env` rakho. `.env` mein apna MySQL password likho. `.env` ko GitHub par upload mat karna.

## 3. Database tables banao
```bash
python manage.py makemigrations accounts workers jobs communications
python manage.py migrate
```

## 4. Admin user banao
```bash
python manage.py createsuperuser
```
Email aur password enter karo. Admin panel: http://127.0.0.1:8000/admin/

## 5. Server start karo
```bash
python manage.py runserver
```
API base URL: http://127.0.0.1:8000/api/

## Main API endpoints
- POST `/api/auth/register/`
- POST `/api/auth/login/`
- GET/PATCH `/api/auth/me/`
- GET `/api/workers/categories/`
- GET `/api/workers/profiles/`
- GET `/api/workers/profiles/nearby/?city=Gandhinagar`
- POST `/api/workers/profiles/`
- GET/POST `/api/workers/customers/`
- GET/POST `/api/workers/businesses/`
- GET/POST `/api/workers/portfolio/`
- GET/POST `/api/jobs/posts/`
- GET/POST `/api/jobs/bookings/`
- GET/POST `/api/jobs/reviews/`
- GET/POST `/api/communications/messages/`

## Login example
POST `/api/auth/login/`
```json
{"email":"worker@example.com","password":"YourPassword123"}
```
Response mein `access` token milega. Protected API requests mein header bhejo:
`Authorization: Bearer YOUR_ACCESS_TOKEN`

## Registration example
POST `/api/auth/register/`
```json
{
  "username":"worker1",
  "email":"worker@example.com",
  "password":"StrongPass123!",
  "phone":"9876543210",
  "role":"worker",
  "city":"Gandhinagar"
}
```

## Important
- Frontend React app ka URL CORS mein allowed hai (`localhost:5173`).
- Frontend developer ko API endpoints aur JWT token header share karo.
- Member 3 ke Admin Panel / QR / Learning / Community jaise modules ko baad mein alag Django apps aur APIs ke roop mein integrate karna hoga.
- Emergency request API, OTP/email verification, chat real-time WebSocket, GPS distance calculation aur deployment is starter version mein abhi included nahi hain.
- Development SECRET_KEY ko production mein zaroor replace karna. `DEBUG=False`, secure HTTPS, strong passwords, backups aur proper permissions deployment se pehle set karo.
