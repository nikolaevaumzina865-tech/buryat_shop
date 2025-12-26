import React from 'react';
import Header from './components/Header';

function App() {
  const products = [
    { id: 1, name: "Дэгэл", price: 15000 },
    { id: 2, name: "Шапка", price: 2500 },
  ];

  return (
    <div>
      <Header />
      <h2>Товары:</h2>
      <ul>
        {products.map(product => (
          <li key={product.id}>
            {product.name} - {product.price} руб.
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;