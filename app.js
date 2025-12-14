"use strict";
const jokesContainer = document.getElementById('jokes');
const btn = document.getElementById('btn');
const getJokes = async () => {
    jokesContainer.classList.remove('fade');
    const URL = 'https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single';
    try {
        const data = await fetch(URL);
        const response = await data.json();
        if (response.joke) {
            jokesContainer.innerText = response.joke;
        }
        else {
            jokesContainer.innerText = 'No joke found!';
        }
        jokesContainer.classList.add('fade');
    }
    catch (error) {
        jokesContainer.innerText = 'Failed to fetch a joke.';
        console.error('Error:', error);
    }
};
btn.addEventListener('click', getJokes);
