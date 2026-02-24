import styles from './BigCard.module.css';

function BigCard(props) {
  return(
  <div className={styles.BigCard}>
    <h3>{props.name}</h3>
    <ul>
      <li><a>{props.link}</a></li>
      <li><a>{props.link2}</a></li>
      <li><a>{props.link3}</a></li>
    </ul>
  </div>
  )

}



export default BigCard;
