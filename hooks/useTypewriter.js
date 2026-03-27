import { useState, useEffect } from "react";

export function useTypewriter(words, speed = 100, deleteSpeed = 50, pause = 2000) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (!words || words.length === 0) return;
    const currentWord = words[wordIndex % words.length];
    let timeout;

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        setIsTyping(true);
        timeout = setTimeout(() => setText(currentWord.slice(0, text.length + 1)), speed);
      } else {
        setIsTyping(false);
        timeout = setTimeout(() => setIsDeleting(true), pause);
      }
    } else {
      if (text.length > 0) {
        setIsTyping(true);
        timeout = setTimeout(() => setText(currentWord.slice(0, text.length - 1)), deleteSpeed);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, speed, deleteSpeed, pause]);

  return { text, isTyping };
}
