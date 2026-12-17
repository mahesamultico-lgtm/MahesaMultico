MAHESA MULTICO - SINGLE PAGE LANDING PAGE

Frontend changes:
- Home, About Us, Services, Portfolio, and Contact Us are displayed on one page.
- Sticky responsive navigation with a mobile menu.
- Navigation and footer links scroll to the matching section.
- Sections reveal with a smooth scroll animation.
- Existing page components and their content are retained.

RUN FRONTEND (Ubuntu/Linux):
1. Open a terminal in the frontend directory:
   cd MahesaMultico-main/frontend
2. Install dependencies:
   npm install
3. Start the development server:
   npm start
4. Open the local URL printed by Parcel (usually http://localhost:1234).

CREATE A PRODUCTION BUILD:
   npm run build

BACKEND NOTE:
The backend folder is included unchanged apart from removing the local .env file.
Copy backend/.env.example to backend/.env and fill in your own MySQL credentials
before starting the backend. Do not publish the .env file or commit real passwords.
