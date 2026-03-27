# File Search Web Application

A simple file search web application with a Node.js backend and a JavaScript frontend. Allows users to search for files and view results in the browser.

## Features
- Node.js backend server
- JavaScript frontend
- File search functionality

## Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) installed

### Backend Setup
1. Clone this repository:
   ```sh
   git clone <your-repo-url>
   cd <repo-folder>
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the backend server:
   ```sh
   node server.js
   ```

### Frontend Setup
1. Open `index.html` in your web browser.
   - You can simply double-click the file, or
   - Serve it using a simple HTTP server (recommended for AJAX to work):
     ```sh
     npx serve .
     ```
     or
     ```sh
     python -m http.server
     ```
2. Make sure the backend server is running (see above).
3. Use the web interface to search for files.

## Usage
- Enter your search query in the frontend and view the results.

## License
MIT
