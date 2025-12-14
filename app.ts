const jokesContainer = document.getElementById('jokes') as HTMLParagraphElement;
const btn = document.getElementById('btn') as HTMLButtonElement;

interface JokeResponse {
  joke: string;
  error?: boolean;
}

const getJokes = async (): Promise<void> => {
  jokesContainer.classList.remove('fade');
  const URL =
    'https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single';

  try {
    const data = await fetch(URL);
    const response: JokeResponse = await data.json();

    if (response.joke) {
      jokesContainer.innerText = response.joke;
    } else {
      jokesContainer.innerText = 'No joke found!';
    }

    jokesContainer.classList.add('fade');
  } catch (error) {
    jokesContainer.innerText = 'Failed to fetch a joke.';
    console.error('Error:', error);
  }
};

btn.addEventListener('click', getJokes);
