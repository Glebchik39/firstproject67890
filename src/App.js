import './App.css';
import  { ReturnHeader } from './components/Header/Header';
import Main from './components/Main/Main';
import { ReturnNavigation } from './components/navigation/navigation';
import {ReturnCard} from './components/Card/Card'
import BigCard from './components/BigCard/BigCard';
function App() {
  return (
    <div className="App">
      <ReturnHeader/>
      <ReturnNavigation/>
      <Main word = "Главная область" p = "Макет страницы на React + JSX (без состояния)."/>
      <ReturnCard/>
      <BigCard name="Боковая панель" link="Документация" link2="Быстрый старт" link3="О проекте" />
    </div>
  );
}

export default App;
