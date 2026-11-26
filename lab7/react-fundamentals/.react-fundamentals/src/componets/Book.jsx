import React from 'react';

const Book = (props) => {
  return (
    <>
      <h2>{props.name}</h2>
      <img src={props.imageURL} alt={props.name} width="150" />
      <h3>Author: {props.author}</h3>
      <h3>Price: Rs. {props.price}</h3>
      <h3>Rating: {props.rating}</h3>
    </>
  );
};

export default Book;