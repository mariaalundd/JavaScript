'use strict';

const form = document.querySelector('#searchForm');
const results = document.querySelector('#results');

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    const value = document.querySelector('#query').value;

    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(value)}`);

    const data = await response.json();

    console.log(data);

    // Clear previous search results
    results.innerHTML = '';

    // Loop through all TV shows
    for (const tvShow of data) {

        // Create article element
        const article = document.createElement('article');

        // Create h2 for the name
        const name = document.createElement('h2');
        name.textContent = tvShow.show.name;

        // Create link
        const link = document.createElement('a');
        link.href = tvShow.show.url;
        link.textContent = tvShow.show.url;
        link.target = '_blank';

        // Create image
        const image = document.createElement('img');

        // Use ternary operator for missing images
        image.src = tvShow.show.image
            ? tvShow.show.image.medium
            : 'https://placehold.co/210x295?text=Not%20Found';

        image.alt = tvShow.show.name;

        // Create summary div
        const summary = document.createElement('div');
        summary.innerHTML = tvShow.show.summary || '';

        // Add elements to article
        article.appendChild(name);
        article.appendChild(link);
        article.appendChild(image);
        article.appendChild(summary);

        // Add article to results
        results.appendChild(article);
    }
});