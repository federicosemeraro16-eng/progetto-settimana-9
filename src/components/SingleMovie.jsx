import { Component } from "react";
import { Col, Modal} from "react-bootstrap";
import CommentArea from "./CommentArea"





class SingleMovie extends Component {

  state = {
    isSelected: false,
  }


  render() {
    return (
      <Col sm={6} lg={4} xl={2}>
        <img onClick={() => { this.setState({ isSelected: true }) }} src={this.props.movie.Poster} className="w-100 movie-poster" alt={`Image file ${this.props.movie.Title}`} />
        <Modal className="blur-modal" data-bs-theme="dark" show={this.state.isSelected} onHide={() => this.setState({ isSelected: false })}>
          <Modal.Header closeButton>
            <Modal.Title>{this.props.movie.Title} ({this.props.movie.Year})</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <img src={this.props.movie.Poster} alt={`Poster film ${this.props.movie.Title}`} className="w-100" />
            <CommentArea id={this.props.movie.imdbID}/>
          </Modal.Body>
        </Modal>
      </Col>
    )
  }
}

export default SingleMovie