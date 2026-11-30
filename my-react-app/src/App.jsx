import './App.css'

class Cat {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.isHappy = true;
  }
  say() {
    return `Мяу, мене звати ${this.name}, мені ${this.age} років.`;
  }

  purr() {
    if (this.isHappy === true) {
      return `Муррррррррррррр`;
    }
    else {
      return `Я сплю`;
    }
  }

}

const cat1 = new Cat('Мурчик', 2);
const cat2 = new Cat('Барсик', 4);
const cat3 = new Cat('Мурка', 10);
const cats = [cat1, cat2, cat3];

function CatCard({ cat }) {
  return (
    <div>
      <h2>{cat.name}</h2>
      <p>Вік: {cat.age}</p>
      <p>{cat.say()}</p>
      <p>{cat.purr()}</p>
    </div>
  )
}

function App() {
  return (
    <>
      <h1>Hello world</h1>
      {cats.map((cat) => (
        <CatCard key={cat.name} cat={cat} />
      ))}
    </>
  )
}

export default App
