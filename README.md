# 🚀 My-React-Js (100-Module Architecture)

A highly scalable, React-based enterprise application built with a **Singleton Service Architecture**. This project is designed to move away from "Spaghetti" state management toward a decoupled, service-oriented structure.



## 🏗️ Architectural Philosophy

The core of this application is the **Singleton Service Pattern**. Instead of relying on complex React Context trees that cause unnecessary re-renders, every module follows a unified lifecycle:

1.  **Model**: Defines the data structure and initial state.
2.  **Service**: A singleton class that handles business logic, validation, and **LocalStorage Persistence**.
3.  **Hook (`useService`)**: A bridge that subscribes UI components to service updates.
4.  **UI Components**: "Smart" Managers that coordinate "Dumb" Forms and Lists.



## 🛠️ Key Features

* **Persistence**: All data is automatically synced to `localStorage`. Refreshing the browser does not lose state.
* **Relational Logic**: Support for "Client-Side Joins" (e.g., Transactions linking to multiple Categories and Types).
* **Polymorphic UI**: Custom components like `DateTimePicker` that adapt based on the required data granularity (Date vs. DateTime).
* **High Information Density**: UI designed with minimal padding and compact controls for professional data-entry efficiency.

## 📂 Project Structure

```text
src/
├── components/ui/       # Shared Atomic Components (DataGrid, Modal, Input)
├── hooks/               # Core hooks (useService)
├── models/              # Data structures and validation logic
├── services/            # Singleton Services (BaseService, TransactionService)
└── features/            # Business Modules (Cities, Categories, Transactions)
    ├── [Module]Form.jsx
    ├── [Module]List.jsx
    └── [Module]Manager.jsx
