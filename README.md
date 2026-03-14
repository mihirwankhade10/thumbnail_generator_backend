# Backend - Video Thumbnail Generator

This is the backend server for the Video Thumbnail Generator project, built with Node.js, Express, and MongoDB.

## Tech Stack

- **Node.js**: JavaScript runtime.
- **Express.js**: Web framework for Node.js.
- **MongoDB**: NoSQL database for storing video metadata and thumbnail information.
- **Mongoose**: ODM for MongoDB.
- **Multer**: Middleware for handling `multipart/form-data` (file uploads).
- **Axios**: Used for downloading mock thumbnails.

## Environment Variables

Create a `.env` file in the root of the `thumbnail_generator_backend` directory with the following variables:

```env
MONGO_URI=mongodb://localhost:27017/video_thumbnail_gen
PORT=5000
```

## Running the Backend

1. Navigate to the backend directory:
   ```bash
   cd thumbnail_generator_backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (Development mode with nodemon):
   ```bash
   npm run dev
   ```
   Or start normally:
   ```bash
   npm start
   ```

The server will be running on `http://localhost:5000`.
