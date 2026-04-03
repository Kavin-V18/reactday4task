import React, { Component } from 'react';

class ClassCard extends Component {
  constructor(props) {
    super(props);
    this.state = { likes: 0 };
  }

  handleLike = () => {
    this.setState((prevState) => ({
      likes: prevState.likes + 1
    }));
  };

  render() {
    return (
        <>
        <div id="cards">
      <div className="card">
        <p>Likes: {this.state.likes}</p>
        <button onClick={this.handleLike}>Like</button>
      </div>
      </div>
      </>
    );
  }
}

export default ClassCard
