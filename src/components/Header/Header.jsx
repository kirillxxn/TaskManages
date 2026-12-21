import styles from "./Header.module.css";
const Header = () => {
  return (
    <>
      <header className={styles.header}>
        <h2 className={styles.header_title}>Dashboard</h2>
        <div className={styles.admin_menu}>
          <span>Admin</span>
          <button className={styles.menu_button} type="button">
            Выйти
          </button>
        </div>
      </header>
    </>
  );
};
export default Header;
