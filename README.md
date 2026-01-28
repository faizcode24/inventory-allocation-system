# Inventory Allocation System

## Tech Stack
- Node.js + Express
- PostgreSQL
- React (minimal)
- Flutter (API usage only)

## Folder Structure
src/
 routes/
 controllers/
 services/
 repositories/
 models/

## API
POST /order

## Concurrency Handling
Uses DB transactions + SELECT FOR UPDATE row locking.