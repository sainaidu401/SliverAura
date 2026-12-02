# SilverAura starter

## 1. Frontend (Next.js + Tailwind) - ready to run: cd frontend, npm install, npm run dev
```bash
npx create-next-app@latest silveraura-frontend   # choose: JavaScript, Tailwind, App Router, No src/, import alias @/*
cd silveraura-frontend
npm i lucide-react
```
Copy the contents of `frontend/` from this zip over the new project (overwrite `app/layout.js`, `app/page.js`, `app/globals.css`), then:
```bash
npm run dev     # http://localhost:3000
```
Put your images in `public/images/` (file names are in `data/products.js`).

## 2. Backend (Express + MongoDB)
```bash
cd backend
npm install
cp .env.example .env     # add your MongoDB Atlas URL + JWT secret
npm run seed             # loads sample products
npm run dev              # http://localhost:5000/api/products
```
## 3. Next steps
Product page, cart page, checkout, Razorpay, admin panel.
