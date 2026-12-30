# Student Portal (frontend)

A small website to add, find, edit and delete student records.
It talks to the Spring Boot API in [studentManagementBackend](https://github.com/lalitchaudhrry/studentManagementBackend).

**Built with:** React, React Router, Axios, Tailwind CSS, Vite

## Pages

| Page | What it does |
| --- | --- |
| `/` | Search box, and a chart where every dot is one student |
| `/students` | List with search, department and year filters, edit and delete |
| `/add` | Form to add a student, with an error message under each wrong field |

## Run it

```bash
npm install
npm run dev
```

The live site's settings are in `.env.production`. For your own computer, use a `.env.local` file:

| Name | Meaning |
| --- | --- |
| `VITE_STUDENT_API_URL` | Address of the backend, for example `http://localhost:9000` |
| `VITE_DEMO_MODE` | `true` shows the "demo with made-up students" line in the footer |

## How the dotted picture works

`src/components/Halftone.jsx` shrinks a picture until one pixel stands for one dot, reads how dark
each pixel is, and draws a black circle of that size. Dark areas get big dots, light areas get small ones,
like a printed newspaper photo. Visitors who ask for reduced motion see it without animation.

Fonts: Rozha One and Hind (SIL Open Font License).
