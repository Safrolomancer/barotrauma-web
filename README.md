# Barotrauma Web

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

An interactive Barotrauma-themed website built with JavaScript, Handlebars and LocalStorage for a university Website Development 2 assignment.

## Features

- Home page with a typing animation, reactor output simulator, crew cards, and a collapsible warning panel.
- Project log with a nine-image carousel and a captain's comment form. New comments last until the page reloads.
- Submarine data board with add, delete, search, sort, and reset controls. It displays the total, average danger, average crew size, and most dangerous submarine, and saves the dataset in LocalStorage.

## Technology

HTML5, CSS3, and vanilla JavaScript. Handlebars 4.7.8 renders the cards, and AOS 2.3.4 animates sections as they scroll into view.

## Live demo

[Barotrauma Web on GitHub Pages](https://safrolomancer.github.io/barotrauma-web/) is pending publication under the proposed repository name.

## Run locally

From the repository root, start a static server with Python 3.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). The page loads Handlebars and AOS from their CDNs.

## Author

Matvii Krylov ([Safrolomancer on GitHub](https://github.com/Safrolomancer), [personal site](https://safrolo.com/)).
