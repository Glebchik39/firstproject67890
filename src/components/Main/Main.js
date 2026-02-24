import styles from './Main.module.css';

function Main(props)
{
  return (
    <div className={styles.Main}>
    <h2>{props.word}</h2>
    <p>{props.p}</p>
  </div>
  )
}


export default Main;
