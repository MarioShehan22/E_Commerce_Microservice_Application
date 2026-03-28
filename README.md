# 🛒 E-Commerce Microservice Application

A scalable **E-Commerce backend system** built using a **microservices architecture**, combining Spring Boot and Node.js services.

---

## 🚀 Project Overview

This project demonstrates how to build a modern e-commerce platform using **independent, loosely coupled microservices**. Each service handles a specific domain such as product management, utility services, and more.

Microservices architecture improves:

* Scalability
* Maintainability
* Independent deployment

---

## 🏗️ Architecture

* API Gateway (Spring Boot)
* Service Registry (Eureka)
* Product Service (Node.js + Express + MongoDB)
* Utility Service (Node.js + Express)
* Other backend services

---

## 🧰 Tech Stack

### Backend

* Spring Boot
* Node.js (Express)
* MongoDB
* MySQL

### Microservices Tools

* Eureka Server (Service Discovery)
* API Gateway

---

## 📁 Project Structure

```
E_Commerce_Microservice_Application/
│── api-gateway/
│── service-registry/
│── product-service-api/
│── utility-service-api/
│── ...
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/MarioShehan22/E_Commerce_Microservice_Application.git
cd E_Commerce_Microservice_Application
```

### 2️⃣ Start backend services

* Run Eureka Server
* Run API Gateway
* Run each microservice

### 3️⃣ Install Node services

```bash
cd product-service-api
npm install
npm run dev
```

---

## 🔌 API Features

* Product Management (CRUD)
* Authentication (JWT-based)
* Microservice communication
* Service discovery using Eureka

---

## 🧠 Key Learning Outcomes

* Microservices architecture design
* REST API development
* Service-to-service communication
* Backend scalability patterns

---

## 📌 Future Improvements

* Dockerize services
* Add CI/CD pipeline
* Implement message broker (Kafka/RabbitMQ)
* Add frontend (React)

---

## 👨‍💻 Author

**Shehan Mario**

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
