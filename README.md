# Bank App

A simple Bank Application built with **React.js** and **Vite** as part of a React learning assignment.

## Features

- Display bank accounts in individual cards.
- Add new bank accounts using a form.
- Delete existing bank accounts.
- Automatically update the total number of accounts.
- Store accounts in the browser using Local Storage.
- Restore saved accounts when the page is refreshed.

## Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Browser Local Storage

## React Concepts Practiced

- Functional Components
- Props
- useState Hook
- useEffect Hook
- Event Handling
- Array Methods (`map`, `filter`)
- Spread Syntax
- State Management
- Controlled Components
- Conditional Rendering
- Local Storage and JSON (`stringify` and `parse`)

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd bank-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

## Data Persistence

The application uses browser Local Storage to save account information.

- Existing accounts are loaded when the application starts.
- New accounts are saved automatically.
- Deleted accounts are removed from the saved data.
- Account information remains available after refreshing the page.

