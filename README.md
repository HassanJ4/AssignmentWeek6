# React Image Gallery

## What This Project Is
This is a React image gallery based loosely on the Week 2 gallery we built in plain HTML, CSS and JavaScript.

The images come from the API: [https://week-6-api.vercel.app/api/images](https://week-6-api.vercel.app/api/images).

## Features
- Fetches images from an external API
- Keyboard navigation (left/right arrows)
- Clickable thumbnail navigation
- Responsive layout
- Accessible alt text from API

## Components
- `Thumbnail.jsx` – Individual thumbnail component
- `Gallery.jsx` – Renders the thumbnail bar
- `App.jsx` – Fetches images, manages state, renders main image

## How It Works
- I used `useState` to keep track of the images and which one is currently showing.  
- I used `useEffect` to fetch the images from the API when the app first loads.  
- The thumbnails are in a separate component (`Gallery.jsx`), and each thumbnail is a `Thumbnail` component.  
- Clicking a thumbnail or pressing left/right arrows updates the main image.  
- Alt text is pulled straight from the API so it works for screen readers.  

## What I Learned
- Using **React hooks** to manage state and side effects.  
- Mapping through arrays in JSX instead of manually creating HTML.  
- Making a layout responsive and accessible.  
- How to break a project into smaller components to make the code cleaner.

## Stretch Goals I Didn’t Do
- Search/filter images by title.  
- Pulling from a bigger API like Unsplash.  

## How to Run It
1. Clone the repo
2. Run `npm install`
3. Run `npm run dev`
4. Open http://localhost:5173 in your browser
