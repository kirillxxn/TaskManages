import SectionTasks from "../../components/SectionTasks/SectionTasks";
import styles from "./Dashboard.module.css";
const Dashboard = () => {
  return (
    <>
      <div className={styles.dashboard}>
        <div className={styles.dashboard_info}>
          <h2 className={styles.dashboard_title}>Dashboard Overview</h2>
          <p className={styles.dashboard_subtitle}>Welcome back, Admin</p>
        </div>
        <div>
          <SectionTasks />
        </div>
      </div>
    </>
  );
};
export default Dashboard;
