# WeatherApp

A small Angular application showing a simple weather forecast UI.

## AI use note

Gemini and Copilot were employed to generate the project documentation to prioritize development

## Prerequisites

- Node.js (recommended v18+)
- npm (comes with Node.js)
- Angular CLI (optional for dev commands): npm install -g @angular/cli

## Installation

1. Clone the repo:
   git clone <repo-url>
2. Open folder location with command line
3. Install dependencies:
   npm install

## Development server

Start the local dev server:
npm start
Open http://localhost:4200/ in your browser. The app will reload on file changes.

## Backend / API

This app expects a backend proxy at:
http://localhost:3000/api/weather/:city

By default the client points to that URL in src/app/weather.service.ts:
- To change the API base URL, update the `apiUrl` variable in that file.

## Notes

- The project was generated with Angular 20.

