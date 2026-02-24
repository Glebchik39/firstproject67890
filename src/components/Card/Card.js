import styles from './Card.module.css';

function Card(props) {
    return (
    <div className={styles.Card}>
    <h3>{props.text}</h3>
    <p>{props.contentik}</p>
  </div>
    )
}

export function ReturnCard() {
  return (
    <div className={styles.container_card}>
      <Card  text="Карточка 1" contentik="Простой текст в карточке." />
      <Card  text="Карточка 2" contentik="Компонент можно переиспользовать.." />
      <Card  text="Карточка 3" contentik="JSX упрощает структуру." />
      <Card  text="Карточка 4" contentik="Всё без useState." />
    </div>
  )
}

export default Card;
