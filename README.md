# Food Ordering MERN

A simple microservices-style food ordering starter built with React, Node.js, Express, MongoDB, Docker, and Jenkins.

## Structure

- `frontend/` React app
- `food-service/` food catalog service
- `order-service/` order management service
- `payment-service/` payment processing service
- `docker-compose.yml` local orchestration
- `Jenkinsfile` CI/CD pipeline

## Run with Docker

```bash
docker compose up --build
```

## Service Ports

- Frontend: `3000`
- Food service: `5001`
- Order service: `5002`
- Payment service: `5003`
- MongoDB: `27017`
