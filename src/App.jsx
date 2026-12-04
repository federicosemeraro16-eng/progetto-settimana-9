
import Header from './components/fixed_components/Header'
import './App.css'
import FilterSection from './components/fixed_components/FilterSection';
import { Component } from 'react';
import CardSection from './components/CardSection';
import Footer from './components/fixed_components/Footer'



class App extends Component {

  state = {
    controlledInput: '',
  }

  handleSearch = (text) => {
    this.setState({ controlledInput: text })

  }
  render() {
    return (
      <>
        <Header handleSearch={this.handleSearch} />
        <FilterSection />
        <main>
          {this.state.controlledInput ? (<CardSection saga={this.state.controlledInput} limit={10} title="Search results"/>)
            :
            <>
              <CardSection saga="Harry Potter" limit={6} title="Harry Potter" />
              <CardSection saga="Avengers" limit ={6} title="Avengers"/>
              <CardSection saga="Star Wars" limit ={6} title="Star wars"/>
              </>}
        </main>
        <Footer/>


      </>

    )
  }
}

export default App
