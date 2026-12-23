# Prit Bhatt • Portfolio

A personal site that brings projects, achievements and contact information together across three pages.

**HTML · CSS · JavaScript**

## How it works

`index.html` introduces the site. `projects.html` and `achievements.html` contain the supporting work. The pages share `style.css` and `script.js`.

## Run locally

Run this command from the project folder, then open [index.html](http://127.0.0.1:8080/index.html).

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

## Page guide

| Page | What to update |
|---|---|
| [Home](index.html) | Introduction and contact links |
| [Projects](projects.html) | Repository and demo destinations |
| [Achievements](achievements.html) | Supporting descriptions and external references |

After changing a repository name, search both the HTML pages and [shared JavaScript](script.js) for references to its old location.

## What to check

Navigate to both supporting pages, try the project links and check the layout on a narrow screen. Verify external destinations and the displayed contact address before deployment.

## Scope and limitations

The site includes public-facing contact information and references to projects that may move. Confirm each URL after repository migration.
