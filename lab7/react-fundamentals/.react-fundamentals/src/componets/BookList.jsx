import React from 'react';
import Book from './Book';
import { books } from '../data.js';

const BookList = () => {
  return (
    <>
      <h1>Book List: Total {books.length} found</h1>

      {books.map((item, index) => (
        <Book key={index} {...item} />
      ))}
    </>
  );
};

export default BookList;