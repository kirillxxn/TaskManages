import styles from "./TaskCard.module.css";

const TaskCard = ({
  icon: Icon,
  title,
  quantity,
  description,
  needsAttention,
}) => {
  return (
    <>
      <article className={styles.article_item}>
        <Icon className={styles.article_item_icon} />
        <div className={styles.article_item_info}>
          <h3 className={styles.item_info_text}>{title}</h3>
          <p className={styles.item_info_quantity}>{quantity}</p>
          <span>{description}</span>
          {needsAttention && (
            <>
              <span>Need attention!</span>
            </>
          )}
        </div>
      </article>
    </>
  );
};
export default TaskCard;
