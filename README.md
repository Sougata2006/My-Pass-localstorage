# &lt;My-Pass/&gt;

**Your own password manager that lives entirely in your browser.**

My-Pass is a simple React app for saving website logins. Everything is stored in your browser's `localStorage`, so nothing is sent to a server. It comes with a dark blue theme, falling snow, and a draggable glass-style music player with synced lyrics.

<!-- Add a screenshot here: ![My-Pass screenshot](./screenshot.png) -->

## Features

- Add a website, username, and password
- Edit or delete any saved entry
- Show or hide the password while typing
- Copy the website, username, or password with one click
- Open a saved website in a new tab
- Toast notifications for save, update, delete, copy, and errors
- Data stays saved after you close or refresh the page
- Falling snow animation in the background
- Draggable glass music player with play/pause, seek bar, volume, loop, and lyrics

## Tech stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [react-toastify](https://www.npmjs.com/package/react-toastify)
- [uuid](https://www.npmjs.com/package/uuid)
- [react-snowfall](https://www.npmjs.com/package/react-snowfall)
- [Lordicon](https://lordicon.com/) animated icons

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) (LTS version)

### Install and run

```bash
git clone <your-repo-url>
cd <your-repo-folder>
npm install
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

### Build for production

```bash
npm run build
```

## Setup notes

**Lordicon script.** The animated icons need this line inside the `<head>` of `index.html`:

```html
<script src="https://cdn.lordicon.com/lordicon.js"></script>
```

**Icons.** The eye and open-in-new-tab icons are loaded from `public/icons/` (`eye.png`, `hidden.png`, `resize.png`).

**Music player files.** Put these in `src/assets/` (or change the import names at the top of `MusicPlayer.jsx`):

| File | Purpose |
| --- | --- |
| `snowman.mp3` | The song |
| `snowman-cover.jpg` | Round cover picture |

The audio and lyrics are not included in this repo. Add your own files, and make sure you have the right to use them.

## How the music player works

- Drag the cover or title to move the player anywhere on the screen
- Use the ▼ button to collapse or expand the controls
- Press **Lyrics** to show the current line, which scrolls along with the song

## Security note

This project is made for learning and personal use. Please be aware that:

- Passwords are saved in **plain text** in `localStorage`, with no encryption
- Anyone with access to your browser profile or computer can read them
- Browser extensions and cross-site scripting (XSS) bugs can access `localStorage`
- Clearing your browser data will delete all saved passwords, and there is no backup

Do not use it to store important passwords such as banking or primary email logins. For those, use a trusted password manager.

## Ideas for the future

- Encrypt saved passwords with a master password
- Export and import saved entries
- Search and filter the password list
- Password generator

## License
This project is licensed under the [MIT License](./LICENSE).
