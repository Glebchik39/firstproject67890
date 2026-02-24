import styles from './navigation.module.css';

function Navigation(props) {
  return (
    <div className={styles.navigation}>
      <p>{props.name}</p>
      <a href={props.href} className={styles.link}>{props.name_link}</a>
      <a href={props.href}  className={styles.link}>{props.name_link2}</a>
      <a href={props.href} className={styles.link}>{props.name_link3}</a>
    </div>  
  );
}

export function ReturnNavigation() {
  return (
    <div className={styles.container2}>
      <Navigation
        name="Навигация"
        name_link="Домой"
        name_link2="Контакты"
        name_link3="Компоненты"
        href = "gfjkkfgjkfjkfjg"
      />
    </div>
  );
}

export default Navigation;
