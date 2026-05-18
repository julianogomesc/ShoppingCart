
---
#### 👤 Author
**Juliano Gomes da Costa**
*   LinkedIn: [julianogomesdacosta](https://www.linkedin.com/in/juliano-gomes-da-costa/)
*   GitHub: [@julianogomesc](https://github.com/julianogomesc)
*   Portfolio: [vetorart.com.br](https://vetorart.com.br/en)

# 🛒 Nuxt 4 E-Commerce Simulator

A lightweight e-commerce product list and shopping cart simulation built to demonstrate modern frontend architecture, state management, and best practices using **Nuxt 4**. Used only to learn and share tool knowledge.

## 🚀 Project Overview

This project showcases a practical implementation of a shopping cart system. It simulates fetching product data, managing cart states, calculating totals, and maintaining data persistence. 

### Key Features & Architecture
* **Nuxt 4 Core**: Leverages the latest Nuxt features for performance and developer experience.
* **API Simulation**: Uses `useFetch` paired with local JSON files to replicate real-world asynchronous API data fetching.
* **State Management**: Built with **Pinia**, decoupling business logic and state rules from the UI components.
* **Session Persistence**: Configured with a session storage persisted state plugin. Data survives page refreshes but is securely cleared once the browser tab is closed.
* **Clean Architecture**: Strong emphasis on splitting core business logic away from presentation components for better maintainability and testing.

> 💡 **Note:** Inventory control, secure data management, and strict safety rules require a dedicated backend API. This project focuses strictly on the client-side experience and architecture.

---

## 🛠️ Tech Stack

* **Framework:** Nuxt 4 
* **State Management:** Pinia (with Session Storage persistence)
* **Styling:** Vue 3, NuxtUI && Taailwind CSS

---

## ⚙️ Setup

Make sure to install the dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## 💻 Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## 📦 Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview the production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

---

📖 Learn more about the framework in the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) and explore [deployment options](https://nuxt.com/docs/getting-started/deployment).
