
import Header from './components/fixed_components/Header'
import './App.css'
import FilterSection from './components/fixed_components/FilterSection';
import CardSection from './components/CardSection';

function App() {
  

  return (
    <>
    <Header/>
    <FilterSection/>
    <main>
      <CardSection saga ="Harry Potter"/>
      <CardSection saga ="Avengers"/>
      <CardSection saga ="Star Wars"/>
    </main>

     
    </>
  )
}

export default App
