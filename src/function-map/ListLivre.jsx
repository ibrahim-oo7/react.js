import { useState } from "react";
import LivreTitle from './LivreTitle';
import LivrePrice from './LivrePrice';
import LivreImg from './LivreImg';

export default function ListLivre(){
     const Livres = [ 
        {"title": "1984","author": "George Orwell","publicationYear": 1949,"genre": "Dystopian","rating": 4.8}, 
        {"title": "To Kill a Mockingbird","author": "Harper Lee","publicationYear": 1960,"genre": "Classic","rating": 4.9}, 
        {"title": "The Great Gatsby","author": "F. Scott Fitzgerald","publicationYear": 1925,"genre": "Classic","rating": 4.4}, 
        {"title": "Pride and Prejudice","author": "Jane Austen","publicationYear": 1813,"genre": "Romance","rating": 4.7}, 
        {"title": "Moby-Dick","author": "Herman Melville","publicationYear": 1851,"genre": "Adventure","rating": 4.1}, 
        {"title": "War and Peace","author": "Leo Tolstoy","publicationYear": 1869,"genre": "Historical Fiction","rating": 4.5}, 
        {"title": "The Alchemist","author": "Paulo Coelho","publicationYear": 1988,"genre": "Philosophical Fiction","rating": 4.7} 
        ]
        const [myBook, setMyBook] = useState(Livres);
        const genres = [...new Set(myBook.map(livre => livre.genre))];
        const [selectedGenre, setSelectedGenre] = useState("");
        // ... kateeml damj l array mea akhraa
        // new kateeml object jdid mn dik set 
        // set katjiblk li khsk bla tikrar fha distinct
         const filteredBooks = selectedGenre
        ? myBook.filter(livre => livre.genre === selectedGenre)
        : myBook;


        const [sortField, setSortField] = useState(""); 
        const [sortOrder, setSortOrder] = useState("asc"); 

        const sortedBooks = [...filteredBooks].sort((a, b) => {
        if (!sortField) return 0; 
        if (sortOrder === "asc") return a[sortField] - b[sortField];
        else return b[sortField] - a[sortField];

});



    const style = {
        padding:"20px",
        width :"300px",
        backgroundColor :"skyblue",
        color :"blue",
        fontSize:"1.5rem",
        border:"none",
        borderRadius:"20px",
        cursor:"pointer"
    }
    const flex ={
        display:"flex",
        gap:"50px",
        flexWrap:"wrap"
    }
    
    return( <div>
    
      {/* <form>
        <select value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)}>
          <option value="">Tous</option>
          {genres.map((genre, i) => (
            <option key={i} value={genre}>{genre}</option>
          ))}
        </select>
      </form> */}

      <form>
  <label>Tri par:</label>
  <select value={sortField} onChange={(e) => setSortField(e.target.value)}>
    <option value="">-- Aucun --</option>
    <option value="publicationYear">Année de publication</option>
    <option value="rating">Note</option>
  </select>

  <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
    <option value="asc">Croissant</option>
    <option value="desc">Décroissant</option>
  </select>
</form>

      <div style={flex}>
       {sortedBooks.map((livre) => (  /*ida bghiti teeml selection ela hsab genre emel filteredBooks.map*/
          <div key={livre.title}>
            <LivreImg />
            <LivreTitle titre={livre.title} />
            <LivrePrice rating={livre.rating} />
            <button style={style}>Read more</button>
          </div>
        ))}
      </div>
    </div>
  );
}