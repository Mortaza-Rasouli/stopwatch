import { useState, useEffect } from "react";
import Stopwatch from "./components/Stopwatch";

export default function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [startTime, setStartTime] = useState(0);

  useEffect(() => {
    let intervalId = null;

    if (isRunning) {
      intervalId = setInterval(() => {
        setElapsedTime(Date.now() - startTime);
      }, 10);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRunning, startTime]);

  function startTimer() {
    setIsRunning(true);
    setIsStarted(true);
    setStartTime(Date.now() - elapsedTime);
  }

  function stopTimer() {
    setIsRunning(false);
  }

  function resetTimer() {
    setIsRunning(false);
    setIsStarted(false);
    setElapsedTime(0);
    setStartTime(0);
  }

  function formatTimer(elapsedTime) {
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);
    let seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
    let minutes = Math.floor((elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));

    const baseTime =
      (hours ? (hours > 9 ? hours : "0" + hours) : "00") +
      ":" +
      (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00") +
      ":" +
      (seconds ? (seconds > 9 ? seconds : "0" + seconds) : "00");

    if (!isStarted) {
      return baseTime;
    }

    return (
      baseTime + "." + (milliseconds > 9 ? milliseconds : "0" + milliseconds)
    );
  }

  return (
    <>
      <Stopwatch
        time={formatTimer(elapsedTime)}
        startTimer={startTimer}
        stopTimer={stopTimer}
        resetTimer={resetTimer}
        isRunning={isRunning}
      />
    </>
  );
}
