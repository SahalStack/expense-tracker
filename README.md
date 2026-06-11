# 💸 Expense Tracker

A clean, minimal expense tracking web app built with React, Redux Toolkit, and Tailwind CSS.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Redux](https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

---

## 🚀 Tech Stack

| Tool          | Purpose                 |
| ------------- | ----------------------- |
| React         | UI framework            |
| Redux Toolkit | Global state management |
| React Router  | Page navigation         |
| Tailwind CSS  | Styling                 |
| LocalStorage  | Data persistence        |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── Navbar.jsx
│   │   ├── NavLink.jsx
│   │   ├── BackButton.jsx
│   │   └── AddExpenseButton.jsx
│   └── expenses/
│       ├── ExpenseCard.jsx
│       └── ExpenseForm.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Expenses.jsx
│   └── AddExpenses.jsx
├── features/
│   └── expenses/
│       └── expenseSlice.js
├── utils/
│   └── helper.js
└── main.jsx
```

---

## 📄 Pages

### Dashboard `/`

- Total amount spent
- Total transactions count
- Recent expenses list

### Add Expense `/add-expenses`

- Form with title, amount, category, date
- Saves to Redux store and LocalStorage

### All Expenses `/expenses`

- Full list of all recorded expenses
- Delete any expense with one click

---

## ⚙️ Getting Started

```bash
# Clone the repo
git clone https://github.com/your-username/expense-tracker.git

# Install dependencies
cd expense-tracker
npm install

# Start dev server
npm run dev
```

---

## 🎨 Design

- **Font** — Outfit (Google Fonts)
- **Theme** — Light
- **Palette** — Emerald + Zinc
- **Responsive** — Mobile first, works on all screen sizes

---

## 📦 Categories

Food, Travel, Shopping, Bills, Entertainment, Healthcare, Education, Personal Care, Savings, Other

---

## 🗃️ State Management

Expenses are stored in **Redux** and synced to **LocalStorage** — data persists on page refresh.

---

## 📱 Mobile

On screens below `md` (768px), a floating action button appears at the bottom-right for quick navigation to Add Expense and View Expenses pages.

---

## License

MIT © [Your Name](https://github.com/your-username)
