# 🎯 AI-Powered Career Platform

AI destekli kariyer platformu — CV yükle, analiz et, iş önerileri al.

![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5-green?logo=springboot)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-ready-blue?logo=docker)
![Render](https://img.shields.io/badge/Render-deployed-purple)

## 🌐 Canlı Demo
**[career-platform-frontend-me8k.onrender.com](https://career-platform-frontend-me8k.onrender.com)**

## ✨ Özellikler
- 🔐 JWT tabanlı kimlik doğrulama (register/login)
- 📄 CV yükleme (PDF) ve Apache PDFBox ile metin çıkarma
- 🤖 Ollama LLM ile AI destekli CV analizi
- 📊 Kullanıcı dashboard'u
- 🛡️ Admin panel (kullanıcı ve CV yönetimi)
- 🐳 Docker ile containerize

## 🏗️ Mimari
career-platform/

├── backend/          # Spring Boot (Java 17)

│   ├── auth/         # JWT, Spring Security

│   ├── user/         # Kullanıcı yönetimi

│   ├── cv/           # CV upload + PDFBox parse

│   ├── ai/           # Ollama AI entegrasyonu

│   └── admin/        # Admin endpoints

├── frontend/         # React

└── docker-compose.yml

## 🛠️ Teknolojiler
| Katman | Teknoloji |
|--------|-----------|
| Backend | Java 17, Spring Boot 3.5, Spring Security |
| Veritabanı | PostgreSQL 16 |
| AI | Ollama (Llama 3.2) |
| Frontend | React, Axios |
| DevOps | Docker, Render |

## 🚀 Yerel Kurulum

### Gereksinimler
- Java 17+
- Maven 3.9+
- Docker Desktop
- Ollama

### Başlatma
```bash
# Veritabanını başlat
docker compose up postgres -d

# Backend
cd backend
./mvnw spring-boot:run

# Frontend
cd frontend
npm install && npm start
```

## 📡 API Endpoints
| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | `/api/auth/register` | Kayıt |
| POST | `/api/auth/login` | Giriş |
| POST | `/api/cv/upload` | CV yükle |
| POST | `/api/cv/{id}/analyze` | AI analizi |
| GET | `/api/admin/stats` | Admin istatistik |

---
Made with ☕ by [Elif Dilay Dikmen](https://github.com/dkmenelf)