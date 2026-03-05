# Soil Heritage Hub

A full-stack platform connecting coffee farmers and consumers through a transparent marketplace.

## Features

- Browse coffee products by region
- Farmer listings
- Product catalog
- Checkout and order management
- Partner application system

## Tech Stack

Frontend
- React
- Vite
- Tailwind CSS

Backend
- Node.js
- Express

Database
- PostgreSQL
- Drizzle ORM

## Architecture

React Frontend
↓
Express REST API
↓
PostgreSQL Database

## API Endpoints

| Method | Endpoint | Description |
|------|------|------|
| GET | /api/products | Fetch all products |
| GET | /api/products/:id | Get product details |
| GET | /api/farmers | Fetch farmers |
| GET | /api/regions | Fetch coffee regions |
| POST | /api/orders | Create new order |
| POST | /api/partners | Submit partner application |

## Project Structure

client/ – React frontend  
server/ – Express backend APIs  
shared/ – Database schema and shared types  

## Local Setup

Clone the repository
# Soil Heritage Hub

A full-stack platform connecting coffee farmers and consumers through a transparent marketplace.

## Features

- Browse coffee products by region
- Farmer listings
- Product catalog
- Checkout and order management
- Partner application system

## Tech Stack

Frontend
- React
- Vite
- Tailwind CSS

Backend
- Node.js
- Express

Database
- PostgreSQL
- Drizzle ORM

## Architecture

React Frontend
↓
Express REST API
↓
PostgreSQL Database

## API Endpoints

| Method | Endpoint | Description |
|------|------|------|
| GET | /api/products | Fetch all products |
| GET | /api/products/:id | Get product details |
| GET | /api/farmers | Fetch farmers |
| GET | /api/regions | Fetch coffee regions |
| POST | /api/orders | Create new order |
| POST | /api/partners | Submit partner application |

## Project Structure

client/ – React frontend  
server/ – Express backend APIs  
shared/ – Database schema and shared types  

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/Bhuvann-dev/soil-heritage-hub.git
cd soil-heritage-hub

### 2. Install dependencies
npm install

### 3. Create .env file
Create a .env file in the root directory and add:

DATABASE_URL=postgresql://postgres:MYbhuvan.11@localhost:5432/soilhub

### 4. Run the project
npm run dev

The application will start on:
http://localhost:5000
