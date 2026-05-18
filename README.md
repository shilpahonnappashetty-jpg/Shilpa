# Focus Flow

Focus Flow is a simple JavaScript task planner built with HTML, CSS, and vanilla JavaScript. It is a good beginner-friendly project for a GitHub repository because it demonstrates DOM manipulation, event handling, filtering, and `localStorage`.

## Features

- Add tasks with High, Medium, or Low priority
- Mark tasks as complete
- Filter tasks by All, Open, and Done
- Delete single tasks
- Clear all completed tasks
- Save tasks in the browser using `localStorage`
- Responsive layout for mobile and desktop screens

## Project Structure

```text
focus-flow-js/
  index.html
  styles.css
  script.js
  sample_output.txt
  README.md
  .gitignore
```

## How to Run

Open `index.html` in any modern browser.

You can also use the VS Code Live Server extension if you prefer running it through a local development server.

## Sample Output

```text
Focus Flow
Completed: 1

Tasks:
1. Prepare GitHub README    Priority: High      Status: Open
2. Practice DOM events      Priority: Medium    Status: Open
3. Review CSS layout        Priority: Low       Status: Done

Available actions:
- Add a new task
- Mark a task complete
- Filter All, Open, or Done tasks
- Delete tasks
- Clear completed tasks
```

## GitHub Upload Steps

```bash
git init
git add .
git commit -m "Add Focus Flow JavaScript project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/focus-flow-js.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Technologies Used

- HTML5
- CSS3
- JavaScript
