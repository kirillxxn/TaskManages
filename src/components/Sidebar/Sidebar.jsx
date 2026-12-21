import styles from "./Sidebar.module.css";
const Sidebar = () => {
  return (
    <>
      <aside className={styles.aside}>
        <h1 className={styles.aside_title}>Task Manager</h1>
        <nav className={styles.aside_nav}>
          <ul className={styles.nav_list_item}>
            <li>Dashboard</li>
            <li>Orders</li>
            <li>Customers</li>
          </ul>
        </nav>
      </aside>
    </>
  );
};
export default Sidebar;
