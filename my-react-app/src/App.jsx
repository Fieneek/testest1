import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://127.0.0.1:5001';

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
  const [cats, setCats] = useState([]);
  const [newCatName, setNewCatName] = useState('');
  const [newCatAge, setNewCatAge] = useState('0');

  useEffect(() => {
    fetch(`${API_URL}/cats`)
      .then((res) => res.json())
      .then((data) => setCats(data))
      .catch((err) => console.error('Failed to fetch cats:', err));
  }, []);

  async function handleAddCat() {
    if (!newCatName.trim()) return;
    try {
      const res = await fetch(`${API_URL}/cats`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCatName.trim(), age: Number(newCatAge) }),
      });
      const createdCat = await res.json();
      setCats([...cats, createdCat]);
      setNewCatName('');
      setNewCatAge('0');
    } catch (err) {
      console.error('Failed to add cat:', err);
    }
  }

  return (
    <>
      <h1>Всі котики:</h1>
      <input type="text" value={newCatName} onChange={(e) => setNewCatName(e.target.value)} />
      <input type="number" value={newCatAge} onChange={(e) => setNewCatAge(e.target.value)} />
      <button onClick={handleAddCat}>Додати котика</button>
      {cats.map((cat, index) => (
        <CatCard key={`${cat.name}-${index}`} cat={cat} />
      ))}
    </>
  )
}

export default App
