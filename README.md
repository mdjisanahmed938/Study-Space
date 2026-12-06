# StudySpace

A small, browser-based study planner for keeping track of school tasks, study sessions, subjects, and quick notes.

> **Project status:** Early prototype. The task list and notes are stored in the browser using `localStorage`. There is no account system or cloud sync yet.

## Features

- Add tasks and assign them to a subject
- Mark tasks as complete, filter the list, and remove tasks
- See a sample daily study plan
- Keep quick notes between visits on the same browser
- Responsive layout for desktop and mobile
- No build tools or installation required

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser.
3. Add a task and try the filters.

You can also use a small local web server if you prefer:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
studyspace/
├── index.html       # Main page and layout
├── styles.css      # Responsive styles
├── app.js          # Task and notes interactions
├── README.md       # Project information
├── LICENSE         # MIT license
└── CONTRIBUTING.md # Contribution guide
```

## Data and privacy

StudySpace currently saves tasks and notes in the browser on the device being used. Clearing browser site data may remove them. Do not use this prototype to store sensitive information.

## Roadmap

- [ ] Let users edit existing tasks
- [ ] Add a weekly calendar view
- [ ] Allow users to create their own subjects
- [ ] Add export and import for task lists
- [ ] Improve keyboard accessibility

## Contributing

Suggestions and bug reports are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is available under the MIT License. See [LICENSE](LICENSE).
