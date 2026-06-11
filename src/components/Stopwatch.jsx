import Button from "./Button";

export default function Stopwatch({
  time,
  startTimer,
  stopTimer,
  resetTimer,
  isRunning,
}) {
  return (
    <>
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-6 rounded-2xl bg-white p-5 shadow-xl lg:h-88 lg:w-140 lg:max-w-none lg:gap-10 lg:p-0">
        <h1 className="font-bold text-2xl lg:text-4xl">Stopwatch⏰</h1>

        <div className="flex items-center justify-center font-mono font-bold tabular-nums sm:text-5xl lg:space-x-2 lg:text-6xl">
          <span>{time}</span>
        </div>

        <div className="flex w-full gap-2 lg:w-auto lg:space-x-6 lg:gap-0">
          <Button onClick={startTimer} variant="start" disabled={isRunning}>
            Start
          </Button>
          <Button onClick={stopTimer} variant="stop" disabled={!isRunning}>
            Stop
          </Button>
          <Button onClick={resetTimer} variant="reset">
            Reset
          </Button>
        </div>
      </div>
    </>
  );
}
