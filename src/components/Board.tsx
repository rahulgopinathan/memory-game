import styles from "./Board.module.css";
import shuffle from "lodash-es/shuffle";
import { CARD_BACK_IMAGES } from "../constants";
import Card from "./Card";
import { useState } from "react";

export default function Board() {
  const [allImages, setAllImages] = useState(() =>
    shuffle(
      [...CARD_BACK_IMAGES, ...CARD_BACK_IMAGES].map((imageUrl, index) => ({
        id: index + 1,
        imageUrl,
        isVisible: false,
      })),
    ),
  );

  const [selectedImages, setSelectedImages] = useState<
    { id: number; imageUrl: string }[]
  >([]);

  function onHandleClick(id: number, imageUrl: string) {
    if (!selectedImages.length) {
      setSelectedImages([{ id, imageUrl }]);
      setAllImages((prevImages) =>
        prevImages.map((image) =>
          image.id === id ? { ...image, isVisible: true } : image,
        ),
      );
      return;
    }

    if (selectedImages[0]?.imageUrl === imageUrl) {
      setAllImages((prevImages) =>
        prevImages.map((image) =>
          image.id === id ? { ...image, isVisible: true } : image,
        ),
      );
      setSelectedImages([]);
    } else {
      setSelectedImages([]);
      setAllImages((prevImages) =>
        prevImages.map((image) =>
          image.id === id ? { ...image, isVisible: true } : image,
        ),
      );
      setTimeout(
        () =>
          setAllImages((prevImages) =>
            prevImages.map((image) =>
              image.id === id || image.id === selectedImages[0]?.id
                ? { ...image, isVisible: false }
                : image,
            ),
          ),
        1000,
      );
    }
  }

  return (
    <div className={styles.Board}>
      <h1>Board Component</h1>

      <div className={styles.container}>
        {allImages.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            image={card.imageUrl}
            isFlipped={card.isVisible}
            onClick={() => onHandleClick(card.id, card.imageUrl)}
          />
        ))}
      </div>
    </div>
  );
}
