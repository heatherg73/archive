import "./App.css";
import React from "react";
import placeholder from "https://assets.codepen.io/7843405/mayForceImg.jpg";

class StarWars extends React.Component {
  constructor() {
    super();
    this.state = {
      loadedCharacter: false,
      name: null,
      height: null,
      homeworld: null,
      image: null,
      died: null,
      diedLocation: null,
      species: null,
      eyeColor: null
    };
  }

  getNewCharacter = () => {
    const randomNumber = Math.floor(Math.random() * 88) + 1; // 1–88
    const url = `https://akabab.github.io/starwars-api/api/id/${randomNumber}.json`; // real JSON endpoint :contentReference[oaicite:1]{index=1}

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        this.setState({
          id: data.id,
          name: data.name,
          height: data.height,
          gender: data.gender,
          homeworld: data.homeworld,
          image: data.image,
          died: data.died,
          diedLocation: data.diedLocation,
          species: data.species,
          eyeColor: data.eyeColor,
          loadedCharacter: true
        });
      })
      .catch((err) => console.error("Fetch failed:", err));
  };

  render() {
    return (
      <>
        <div>
          <button type="button" onClick={this.getNewCharacter} className="btn">
            Random Character
          </button>
        </div>
        <div className="flex-container">
          <div className="item two">
            {this.state.loadedCharacter && (
              <>
                <h1>{this.state.name}</h1>
                <p>
                  <strong>Height:</strong> {this.state.height}cm
                </p>
                <p>
                  <strong>Eye Color:</strong> {this.state.eyeColor}
                </p>
                <p>
                  <strong>Died:</strong> {this.state.died}
                </p>
                <p>
                  <strong>Location of Death:</strong> {this.state.diedLocation}
                </p>
                <p>
                  <strong>Species:</strong> {this.state.species}
                </p>
                <p>
                  <strong>Homeworld:</strong> {this.state.homeworld}
                </p>
              </>
            )}
          </div>
          <div className="item two">
            <p>
              <img
                id="character-image"
                src={this.state.image || placeholder}
                alt={this.state.name || "Star Wars character"}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = placeholder;
                }}
              />
            </p>
          </div>
        </div>
      </>
    );
  }
}

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <StarWars />
      </header>
    </div>
  );
}

export default App;
