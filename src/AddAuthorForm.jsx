import React from 'react';
import { connect } from 'react-redux';
import './AddAuthorForm.css';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const schema = {
    type: 'object',
    properties: {
        name: { type: 'string' },
        imageUrl: { type: 'string', format: 'uri' },
        books: { type: 'array', items: { type: 'string' }, minItems: 1 }
    },
    required: ['name', 'imageUrl', 'books']
};

const validate = ajv.compile(schema);

function AuthorForm({ onAddAuthor }) {
  const [name, setName] = React.useState('');
  const [imageUrl, setImageUrl] = React.useState('');
  const [books, setBooks] = React.useState([]);
  const [bookTemp, setBookTemp] = React.useState('');
  const [errors, setErrors] = React.useState({});

  function getErrors(author) {
    const foundErrors = {};

    if (!validate(author)) {
      validate.errors.forEach(error => {
        if (error.instancePath === '/name') foundErrors.name = 'Name is required';
        if (error.instancePath === '/imageUrl') foundErrors.imageUrl = 'Must be a valid URL';
        if (error.instancePath.startsWith('/books')) {
          foundErrors.books = error.instancePath === '/books'
            ? 'At least one book is required'
            : 'Book titles cannot be empty';
        }
      });
    }

    return foundErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const author = {
      name: name.trim(),
      imageUrl: imageUrl.trim(),
      books: books.map(book => book.trim()).filter(Boolean)
    };
    const foundErrors = getErrors(author);

    if (Object.keys(foundErrors).length) {
      setErrors(foundErrors);
      return;
    }

    onAddAuthor(author);
  }

  function handleAddBook() {
    const book = bookTemp.trim();
    if (!book) return;

    setBooks(currentBooks => [...currentBooks, book]);
    setBookTemp('');
    setErrors(currentErrors => ({ ...currentErrors, books: undefined }));
  }

  function clearError(field) {
    setErrors(currentErrors => ({ ...currentErrors, [field]: undefined }));
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="AddAuthorForm__input">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          name="name"
          value={name}
          onChange={event => {
            setName(event.target.value);
            clearError('name');
          }}
        />
        {errors.name && <span className="AddAuthorForm__error">{errors.name}</span>}
      </div>

      <div className="AddAuthorForm__input">
        <label htmlFor="imageUrl">Image URL</label>
        <input
          id="imageUrl"
          type="text"
          name="imageUrl"
          value={imageUrl}
          onChange={event => {
            setImageUrl(event.target.value);
            clearError('imageUrl');
          }}
        />
        {errors.imageUrl && <span className="AddAuthorForm__error">{errors.imageUrl}</span>}
      </div>

      <div className="AddAuthorForm__input">
        <label htmlFor="bookTemp">Books</label>
        {books.map(book => <p key={book}>{book}</p>)}
        <input
          id="bookTemp"
          type="text"
          name="bookTemp"
          value={bookTemp}
          onChange={event => setBookTemp(event.target.value)}
        />
        <input type="button" value="+" onClick={handleAddBook} />
        {errors.books && <span className="AddAuthorForm__error">{errors.books}</span>}
      </div>

      <input type="submit" value="Add" />
    </form>
  );
}

function AddAuthorForm({ onAddAuthor }) {
  return (
    <div className="AddAuthorForm">
      <h1>Add Author</h1>
      <AuthorForm onAddAuthor={onAddAuthor} />
    </div>
  );
}

function mapDispatchToProps(dispatch, ownProps) {
  return {
    onAddAuthor: author => {
      dispatch({ type: 'ADD_AUTHOR', author });
      ownProps.history.push('/');
    }
  };
}

export default connect(null, mapDispatchToProps)(AddAuthorForm);
