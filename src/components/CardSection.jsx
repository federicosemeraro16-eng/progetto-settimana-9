import { Component } from "react";
import { Row, Col, Spinner, Alert,Container } from "react-bootstrap";
import { baseUrlOmdb } from "../config/config";
import './CardSection.css';


class CardSection extends Component {

  state = {
    film: [],
    isLoading: false,
    error: null
  }

  fetchMovies = async () => {
    try {
      this.setState({ isLoading: true })
      this.setState({error:null})
      const response = await fetch(`${baseUrlOmdb}&s=${this.props.saga}`);
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`)
      }
      const data = await response.json();
      if(data.Response === "False"){
        throw new Error(`Error:${data.Error}`)
      }
      this.setState({ film: data.Search.slice(0, this.props.limit) })
    } catch (errore) {

      this.setState({ error: errore.message })
      console.error(`Error: ${errore.message}`)
    } finally {
      this.setState({ isLoading: false })
    }
  }
  componentDidMount = async () => {
    this.fetchMovies();
  }
  componentDidUpdate = (prevProps) => {
    if (prevProps.saga !== this.props.saga) {
      this.fetchMovies();
    }
  }
  render() {
    return (
      <section className="px-4 mb-4">
        <h3 className="fs-5 mb-2">{this.props.title}</h3>
        {this.state.isLoading && (
          <Container className="d-flex justify-content-center my-4">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          </Container>
        )}
        {this.state.error && (
          <Alert variant="danger">
            <Alert.Heading>Ops,Qualcosa è andato storto!</Alert.Heading>
            <p>
              {this.state.error}
            </p>
          </Alert>
        )}
        <Row className="g-2">
          {this.state.film.map((movie) => (
            <Col sm={6} lg={4} xl={2} key={movie.imdbID}>
              <img src={movie.Poster} className="w-100 movie-poster" alt={`Image file ${movie.Title}`} />
            </Col>
          ))}
        </Row>
      </section>
    )
  }
}


export default CardSection