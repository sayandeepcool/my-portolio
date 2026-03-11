import { useEffect, useState } from "react";

export const useTypingEffect = (words, pause = 2000) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let speed = isDeleting ? 50 : 100;

    const tick = () => {
      if (isDeleting) {
        setText(currentWord.substring(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      } else {
        setText(currentWord.substring(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }

      if (!isDeleting && charIndex === currentWord.length) {
        speed = pause;
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }
    };

    const t = setTimeout(tick, speed);
    return () => clearTimeout(t);
  }, [words, wordIndex, charIndex, isDeleting, pause]);

  return text;
};