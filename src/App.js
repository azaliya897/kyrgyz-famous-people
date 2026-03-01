import React, { useState } from "react";
import people from "./peopleData";
import "./App.css";

function App() {
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [activeInfo, setActiveInfo] = useState("");

  const handlePersonClick = (person) => {
    setSelectedPerson(person);
    setActiveInfo("");
  };

  return (
    <div className="container">
      <h1>Знаменитые люди Кыргызстана</h1>

      <div className="people-list">
        {people.map((person) => (
          <div
            key={person.id}
            className={`person-card ${selectedPerson?.id === person.id ? "active" : ""}`}
            style={{ backgroundColor: getCardColor(person.id) }}
            onClick={() => handlePersonClick(person)}
          >
            <h3>{person.name}</h3>
            <p>{person.years}</p>
          </div>
        ))}
      </div>

      {selectedPerson && (
        <div className="info-section">
          <h2>{selectedPerson.name}</h2>
          <h4>{selectedPerson.years}</h4>
          <div className="info-buttons">
            <button onClick={() => setActiveInfo("work")}>💼 Работа</button>
            <button onClick={() => setActiveInfo("achievements")}>🏆 Достижения</button>
            <button onClick={() => setActiveInfo("interests")}>🎵 Интересы</button>
          </div>
          {activeInfo && <div className="info-box">{selectedPerson.info[activeInfo]}</div>}
        </div>
      )}
    </div>
  );
}

// Функция для разных цветов карточек
function getCardColor(id) {
  const colors = ["#ffd54f", "#4fc3f7", "#ff8a65", "#ba68c8", "#81c784", "#f06292", "#90a4ae", "#ffb74d"];
  return colors[(id - 1) % colors.length];
}

export default App;