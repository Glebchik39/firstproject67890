import styles from './Header.module.css';

function Header(props) {
  return( <div className={styles.Header}>
    <div className={styles.content}>
    <h1>
      {props.name}
      <span className={styles.badge}>{props.version}</span>
    </h1>
    <div className={styles.muted}>{props.subtitle}</div>
    </div>
  </div>  
  )
};

export function ReturnHeader()
{
  return(
  <Header name = 'MyApp' version = "v123" subtitle = "Макет страницы на React (JSX)"></Header>
  )
}

export default Header;
