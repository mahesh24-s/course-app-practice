# Top Courses - Codehelp

A React-based web application that displays top courses from various categories, with filtering and liking functionality.

## Features

- Fetches top courses from a remote API.
- Filter courses by category (Development, Business, Design, Lifestyle, All).
- Like/unlike courses with instant feedback.
- Responsive UI styled with Tailwind CSS.
- Loading spinner for better UX.

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/yourusername/top-courses.git
   cd top-courses
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

3. Start the development server:
   ```sh
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── public/
│   ├── favicon.ico
│   ├── index.html
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js
│   ├── data.js
│   ├── index.css
│   ├── index.js
│   └── components/
│       ├── Card.js
│       ├── Cards.js
│       ├── Filter.js
│       ├── Navbar.js
│       ├── Spinner.css
│       └── Spinner.js
├── package.json
├── tailwind.config.js
└── .gitignore
```

## Technologies Used

- React
- Tailwind CSS
- React Toastify
- React Icons

## API

Courses are fetched from:

https://codehelp-apis.vercel.app/api/get-top-courses

## License

This project is licensed under the MIT License.
