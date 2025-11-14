import logo from './logo.svg';
import './App.css';
import Header from './function-map/header';
import Footer from './function-map/footer';
import DachedList from './function-map/DachedList';
import TableList from './function-map/TableList';
import ListLivre from './function-map/ListLivre';

function App() {
 
  return (
    <div className="App">
      
     <Header />
     <DachedList />
     <TableList />
     <Footer />

      <ListLivre />
     

    </div>
  );
}

export default App;
