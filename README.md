#  Finance Dashboard

##  Overview

This project is a frontend-based finance dashboard built using React. It allows users to track financial activities, view summaries, analyze spending patterns, and manage transactions in a simple and intuitive interface.

The goal of this project is to demonstrate frontend development skills including UI design, component structuring, and state management.


##  Features

###  Dashboard Overview

- Displays total balance, income, and expenses.
- Automatically updates based on transactions.

###  Transactions Section

- View list of all transactions
- Filter by:

  1. All
  2. Income
  3. Expense
- Admin users can add new transactions

###  Role-Based UI

- Viewer:

  * Can only view data
- Admin:

  * Can add transactions
- Role switching implemented using a dropdown

###  Spending Insights

- Shows highest spending category
- Provides quick understanding of spending patterns

###  Pie Chart Visualization

- Displays spending breakdown by category
- Dynamic updates when transactions change
- Includes labels and legend for clarity

###  Data Persistence

- Uses localStorage to save transactions
- Data remains after page refresh


##  Tech Stack

* React (Frontend)
* JavaScript
* CSS
* Recharts (for charts)


##  Setup Instructions

1. Clone the repository:

```bash
git clone <your-repo-link>
```

2. Navigate to project folder:

```bash
cd finance-dashboard
```

3. Install dependencies:

```bash
npm install
```

4. Run the project:

```bash
npm run dev
```

5. Open in browser:

```
http://localhost:5173
```

---

##  Approach

* Used **component-based architecture** for modular design
* Managed state using **React useState**
* Used **useEffect with localStorage** for persistence
* Passed data via **props** to maintain unidirectional data flow
* Built reusable and simple UI components for clarity

---

##  Edge Case Handling

* Displays message when no transaction data is available
* Handles empty expense data in pie chart
* Prevents adding empty transactions
* UI adjusts based on user role (viewer/admin)

---

##  UI & UX

* Clean and minimal design
* Responsive layout using flexible containers
* Interactive elements (hover effects, buttons)
* Clear visual hierarchy for better readability

---

##  Future Improvements (Optional)

* Dark mode toggle
* Edit/Delete transactions
* Advanced filters (date/category)
* Export data (CSV/JSON)
* Backend integration

---

##  Conclusion

This project demonstrates a practical understanding of frontend development, including UI design, state management, and user interaction handling.

