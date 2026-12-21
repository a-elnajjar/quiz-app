import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createStore } from 'redux';
import AuthorQuiz from './AuthorQuiz';

const state = {
  turnData: {
    books: ['The Shining', 'IT', 'David Copperfield', 'A Tale of Two Cities', 'Hamlet', 'Macbeth', 'Romeo and Juliet'],
    author: {
      name: 'Charles Dickens',
      imageUrl: 'images/authors/charlesdickens.jpg',
      imageSource: 'Wikimedia Commons',
      books: ['David Copperfield', 'A Tale of Two Cities']
    }
  },
  highlight: 'none',
  score: { correct: 0, total: 0 }
};

function renderQuiz(quizState = state) {
  const store = createStore((currentState = quizState) => currentState);
  const dispatch = vi.spyOn(store, 'dispatch');

  render(
    <Provider store={store}>
      <MemoryRouter>
        <AuthorQuiz />
      </MemoryRouter>
    </Provider>
  );

  return dispatch;
}

describe('Author Quiz', () => {
  it('renders the quiz', () => {
    renderQuiz();

    expect(screen.getByRole('heading', { name: 'Author Quiz' })).toBeInTheDocument();
    expect(screen.getByAltText('Author')).toHaveAttribute('src', state.turnData.author.imageUrl);
  });

  it.each([
    ['none', ''],
    ['wrong', 'red'],
    ['correct', 'green']
  ])('shows the expected background for %s feedback', (highlight, color) => {
    renderQuiz({ ...state, highlight });

    expect(screen.getByAltText('Author').closest('.turn').style.backgroundColor).toBe(color);
  });

  it('dispatches the selected answer', () => {
    const dispatch = renderQuiz();

    userEvent.click(screen.getByText('The Shining'));

    expect(dispatch).toHaveBeenCalledWith({
      type: 'ANSWER_SELECTED',
      answer: 'The Shining'
    });
  });
});
