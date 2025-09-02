import React from 'react'
import { useState } from "react";
import './index.css';
import axios from 'axios';

const BookFinder = () => {
  const [bookTitle, setBooktitle] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false); //this is loader state which is used to for loading books.

  const searchBooks = async () => {
    if (!bookTitle) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `https://openlibrary.org/search.json?title=${bookTitle}`
      );
      console.log(res.data); //he we will see the book list
      setBooks(res.data.docs);   // Here docs has book list
    } catch (error) {
      console.error("Error fetching books:", error);
    }finally{
      setLoading(false);
    }
  };


  return (
    <div>
      <h1>Book Finder</h1>

      <input //search input 
        type="text"
        className='search-input'
        value={bookTitle}
        onChange={(e) => setBooktitle(e.target.value)}
        placeholder="Enter book title"
      />
       <button onClick={searchBooks} className='button'>
        Search
      </button>

      {loading && <p>Loading books...</p>}

      {/*Books results recieved Here*/}
      <ul className='main-container'>
        {books.slice(0, 15).map((book, index) => {
          const {title,author_name,first_publish_year} = book;
          return(
          <li key={index} className='list-type'>
            <h4 className='book-title'>{title}</h4>
            <div className='book-author'>
              {author_name ? `by ${author_name.join(", ")}` : "Unknown"}
            </div>
            <p>{first_publish_year}</p>
          </li>
          );
        })}
      </ul>
    </div>
  )
}

export default BookFinder
