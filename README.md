# FlavorFiesta - Recipe App

This is a full-stack recipe discovery application built with React and a Manifest-powered backend.

## Features

- **User Authentication**: Secure sign-up and login for users.
- **Recipe Discovery**: Browse a collection of recipes.
- **Create & Share**: Authenticated users can upload their own recipes with images.
- **Favorites**: Users can save their favorite recipes to their personal collection.
- **Responsive Design**: A modern, mobile-first interface built with Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- A running instance of the Manifest backend generated from the `manifest.yml` file.

### Frontend Setup

1.  **Clone the repository** (or extract the generated files).

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure environment variables**:
    Create a `.env` file in the root of the frontend directory and add the following:

    ```env
    VITE_API_URL=http://localhost:3000/api # Your Manifest backend URL
    VITE_APP_ID=FlavorFiesta
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.

## Backend Setup

This application requires a backend powered by Manifest. Use the provided `manifest.yml` schema to generate and deploy the backend service. Ensure you set the `JWT_SECRET` environment variable in your backend deployment environment for authentication to work correctly.
