import styles from "./Dashboard.module.css";
const Dashboard = () => {
  return (
    <>
      <div className={styles.dashboard}>
        <div className={styles.dashboard_info}>
          <h2 className={styles.dashboard_title}>Dashboard Overview</h2>
          <p>Welcome back, Admin</p>
        </div>
        <ul className={styles.dashboard_list}>
          <li className={styles.list_item}>Complete project</li>
          <li className={styles.list_item}>Review orders</li>
          <li className={styles.list_item}>Update profile</li>
        </ul>
      </div>
    </>
  );
};
export default Dashboard;
