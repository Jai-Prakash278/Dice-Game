import { useState, useEffect } from "react";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import RoleDice from "./RoleDice";
import Button from "./Button";
import Rules from "./Rules";

const GamePage = () => {
  const [score, setScore] = useState(0);
  const [selectedNumber, setselectedNumber] = useState(null);
  const [currentDice, setCurrentDice] = useState(1);
  const [error, setError] = useState("");
  const [showRules, setshowRules] = useState(false);

  //   useEffect(() => {

  //     if (selectedNumber === null) return;

  //     if (selectedNumber === currentDice) {
  //       setScore((prev) => (prev += currentDice));
  //     } else {
  //       setScore((prev) => prev - 2);
  //     }
  //   }, [currentDice]);

  const reset = () => {
    setScore(0);
  };

  const generateNumber = () => {
    return Math.floor(Math.random() * 6) + 1;
  };

  const roleDice = () => {
    if (!selectedNumber) {
      setError("You have not selected any number");
      return;
    }

    setError("");

    const randomNumber = generateNumber();
    setCurrentDice((prev) => randomNumber);

    if (selectedNumber === randomNumber) {
      setScore((prev) => prev + randomNumber);
    } else {
      setScore((prev) => prev - 2);
    }

    setselectedNumber(undefined);
  };

  return (
    <div className="flex flex-col w-[90%] mx-auto py-6 justify-center gap-4 h-screen">
      <div className="flex items-center justify-between ">
        <TotalScore score={score} setScore={setScore} />
        <Button text="Go to Home" />
        <NumberSelector
          selectedNumber={selectedNumber}
          setselectedNumber={setselectedNumber}
          error={error}
          setError={setError}
        />
      </div>
      <div className="self-center mt-8">
        <RoleDice
          currentDice={currentDice}
          setCurrentDice={setCurrentDice}
          roleDice={roleDice}
        />
      </div>
      <div className="flex flex-col items-center gap-3 mt-6">
        <Button
          text="Reset Score"
          isOutline={true}
          to="/gamepage"
          reset={reset}
        />
        {/* <Button text={showRules ? 'Hide Rules' : 'Show Rules' } to='/gamepage' /> */}
        <button
          className="py-2 px-4 w-[180px] max-w-[180px] bg-black text-white rounded-md font-medium cursor-pointer hover:bg-gray-700 transition-all duration-300 ease-in-out"
          onClick={() => setshowRules((prev) => !prev)}
        >
          {showRules ? "Hide" : "Show"} Rules
        </button>
        {showRules && <Rules />}
      </div>
    </div>
  );
};

export default GamePage;
