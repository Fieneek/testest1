import { useState } from 'react'
import './App.css'

function CatCard({ cat }) {
  const [isHappy, setIsHappy] = useState(false);

  let className = "cat-card cat-card-happy";
  if (isHappy === false) {
    className = "cat-card cat-card-sleep";
  }

  let text;

  if (isHappy === true) {
    text = 'Муррр';
  } else {
    text = 'Я сплю';
  }

  return (
    <div className={className}>
      <h2>{cat.name}</h2>
      <p>Вік: {cat.age}</p>
      <p>{text}</p>
      <button onClick={() => setIsHappy(true)}>Погладити</button>
    </div>
  )
}

function App() {

  const [cats, setCats] = useState([
    {
      name: "Мурчик",
      age: 2
    },
    {
      name: "Барсик",
      age: 4
    },
    {
      name: "Мурка",
      age: 10
    },
    {
      name: "Мявчик",
      age: 5,
    }
  ]);

  const catsList = [];
  for (let cat of cats) {
    catsList.push(<CatCard key={cat.name} cat={cat} />);
  }
  const [newCatName, setNewCatName] = useState('');
  const [newCatAge, setNewCatAge] = useState('0');

  return (
    <>
      <h1>Всі котики:</h1>
      <input type="text" value={newCatName} onChange={(e) => setNewCatName(e.target.value)}></input>
      <input type="number" value={newCatAge} onChange={(e) => setNewCatAge(e.target.value)}></input>
      <button onClick={() => setCats([...cats, { name: newCatName, age: newCatAge }])}>Додати котика</button>
      {catsList}
    </>
  )
}

export default App
