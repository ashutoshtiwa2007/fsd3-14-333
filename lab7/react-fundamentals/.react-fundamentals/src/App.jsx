
function App() {
  const books = [
    {
      name: "The Alchemist",
      author: "Paulo Coelho",
      price: 299,
      rating: 4.5,
      imageURL: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg"
    },
    {
      name: "Atomic Habits",
      author: "James Clear",
      price: 450,
      rating: 4.8,
      imageURL: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
    },
    {
      name: "Rich Dad Poor Dad",
      author: "Robert T. Kiyosaki",
      price: 350,
      rating: 4.6,
      imageURL: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
    }
  ];

  return (
    <>
      <h1>Book Store</h1>

      {books.map((item, index) => (
        <Hello key={index} {...item} />
      ))}
    </>
  );
}

function Hello(args) {
  return (
    <>
      <h1>{args.name}</h1>
      <img src={args.imageURL} alt={args.name} width="150" />
      <h2>Rs. {args.price}</h2>
      <h3>Author: {args.author}</h3>
      <h3>Rating: {args.rating} </h3>
    </>
  );
}

export default App;
