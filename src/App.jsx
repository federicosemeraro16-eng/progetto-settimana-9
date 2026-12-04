
import Header from './components/fixed_components/Header'
import './App.css'
import FilterSection from './components/fixed_components/FilterSection';
import { Component } from 'react';
import CardSection from './components/CardSection';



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
              <CardSection saga="Harry Potter" limit={6} />
              <CardSection saga="Avengers" limit ={6}/>
              <CardSection saga="Star Wars" limit ={6}/></>}
        </main>


      </>

    )
  }
}

export default App
