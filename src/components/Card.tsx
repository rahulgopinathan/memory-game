type CardProps = {
  id: number;
  image: string;
  isFlipped: boolean;
  onClick: () => void;
};

import styles from "./card.module.css";

export default function Card({ id, image, isFlipped, onClick }: CardProps) {
  return (
    <div className={styles.card} onClick={onClick}>
      {isFlipped ? (
        <img src={image} alt={`Card ${id}`} />
      ) : (
        <div className={styles.cardBack}></div>
      )}
    </div>
  );
}
