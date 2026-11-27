import styles from "./CharacterCard.module.css";

export default function CharacterCard({ character, size = "normal", showPower = false }) {
  return (
    <div className={`${styles.card} ${styles[size]}`}>
      <img
        className={styles.image}
        src={character.image}
        alt={character.name}
        draggable={false}
      />
      <span className={styles.name}>{character.name}</span>
      {showPower && (
        <span className={styles.power}>パワー {character.power}</span>
      )}
    </div>
  );
}
