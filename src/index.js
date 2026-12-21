import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter, Route } from 'react-router-dom';
import { createStore } from 'redux';
import { Provider } from 'react-redux';
import './index.css';
import AuthorQuiz from './AuthorQuiz';
import AddAuthorForm from './AddAuthorForm';
import { register as registerServiceWorker } from './serviceWorker';
import { shuffle, sample } from 'underscore';
import authors from './authors.json';

function getTurnData(authors) {
  const allBooks = authors.reduce((books, author) => books.concat(author.books), []);
  const books = shuffle(allBooks).slice(0, 4);
  const answer = sample(books);

  return {
    books,
    author: authors.find(author => author.books.includes(answer))
  };
}

function reducer(
  state = { authors, turnData: getTurnData(authors), highlight: '', score: { correct: 0, total: 0 } },
  action) {
  switch (action.type) {
    case 'ANSWER_SELECTED': {
      if (state.highlight !== '') return state;

      const isCorrect = state.turnData.author.books.includes(action.answer);
      return {
        ...state,
        highlight: isCorrect ? 'correct' : 'wrong',
        score: {
          correct: state.score.correct + (isCorrect ? 1 : 0),
          total: state.score.total + 1
        }
      };
    }
    case 'CONTINUE':
      return { ...state, highlight: '', turnData: getTurnData(state.authors) };
    case 'ADD_AUTHOR':
      return { ...state, authors: state.authors.concat(action.author) };
    case 'RESET_GAME':
      return {
        ...state,
        highlight: '',
        score: { correct: 0, total: 0 },
        turnData: getTurnData(state.authors)
      };
    default:
      return state;
  }
}

const devTools = window.__REDUX_DEVTOOLS_EXTENSION__;
const store = devTools ? createStore(reducer, devTools()) : createStore(reducer);

ReactDOM.render(
  <BrowserRouter>
    <Provider store={store}>
      <React.Fragment>
        <Route exact path="/" component={AuthorQuiz} />
        <Route path="/add" component={AddAuthorForm} />
      </React.Fragment>
    </Provider>
  </BrowserRouter>, document.getElementById('root'));

registerServiceWorker();
