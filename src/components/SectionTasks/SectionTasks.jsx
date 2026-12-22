import styles from "./SectionTasks.module.css";
import { ClipboardList, ClockFading, CircleCheckBig } from "lucide-react";
import TaskCard from "../TaskCard/TaskCard";

const tasks = [
  {
    id: 1,
    icon: ClipboardList,
    title: "Total Tasks",
    quantity: 24,
    description: "All tasks assigned",
  },
  {
    id: 2,
    icon: ClockFading,
    title: "In Progress",
    quantity: 8,
    description: "Currently being worked on",
    needsAttention: true,
  },
  {
    id: 3,
    icon: CircleCheckBig,
    title: "Completed",
    quantity: 16,
    description: "Successfully finished",
  },
];
const SectionTasks = () => {
  return (
    <>
      <section className={styles.section}>
        {tasks.map((task) => {
          return (
            <TaskCard
              key={task.id}
              icon={task.icon}
              title={task.title}
              quantity={task.quantity}
              description={task.description}
              needsAttention={task.quantity > 5}
            />
          );
        })}
      </section>
    </>
  );
};
export default SectionTasks;
