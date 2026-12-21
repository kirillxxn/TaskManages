import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./pages/Dashboard/Dashboard";
import styles from "./App.module.css";
const App = () => {
  return (
    <>
      <div className={styles.main}>
        <Sidebar />
        <div className={styles.app}>
          <Header />
          <Dashboard />
        </div>
      </div>
    </>
  );
};

export default App;
