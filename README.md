# react-node-fx-connect


## 1. Requirements

- Node.js (LTS version)
- npm (included with Node.js)
- An internet connection (React is loaded through a CDN)

### Install Node.js

1. Visit the official [Node.js website](https://nodejs.org/en/download).
2. Download the LTS (Long-Term Support) version for your operating system.
3. Run the installer and follow the installation instructions.

### Verify the installation

Open a terminal (Command Prompt, PowerShell, or Git Bash) and run:

```bash
node -v
```

Then check npm:

```bash
npm -v
```

Both commands should return version numbers.

## 2. Get the project

Clone the repository:

```bash
git clone https://github.com/bennettamy/react-node-fx-connect.git"
```

Navigate into the project directory:

```bash
cd react-node-fx-connect
```

## 3. Install dependencies

Run:

```bash
npm install
```

This installs the project's npm dependencies (if any).

## 4. Project structure

```text
react-node-fx-connect/
│
├── server/
│   └── server.js
│
├── client/
│   └── index.html
│
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

- **server:** Contains the Node.js backend.
- **client:** Contains the HTML page and React code.
- **server.js:** Creates the HTTP server and serves the webpage.
- **index.html:** Loads React and renders the application.
- **package.json:** Contains project information and npm scripts.

## 5. Run the application

From the project root directory, run:

```bash
npm start
```

You should see:

```text
Server running at http://localhost:3000
```

## 6. Open the application

Open your browser and visit:

http://localhost:3000

You should see:

**Hello World!**

## 7. Stop the server

Return to your terminal and press:

```text
Ctrl + C
```

The server will stop running.

## Technologies

- Node.js
- npm
- React
- JavaScript
- HTML
- HTTP