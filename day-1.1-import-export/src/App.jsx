import { name,age } from "./name";
import Hey from "./default";

const App = () => {
  return (
    <div>
      <h1>This is default export</h1>
      <h1>{name}</h1>
      <h2>{age}</h2>
      <Hey />

    </div>
  )
}

export default App
