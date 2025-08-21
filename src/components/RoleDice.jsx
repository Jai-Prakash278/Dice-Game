import Img_1 from "../assets/dice_1.png";
import Img_2 from "../assets/dice_2.png";
import Img_3 from "../assets/dice_3.png";
import Img_4 from "../assets/dice_4.png";
import Img_5 from "../assets/dice_5.png";
import Img_6 from "../assets/dice_6.png";

const RoleDice = ({currentDice, setCurrentDice, roleDice}) => {
  const diceImages = [Img_1, Img_2, Img_3, Img_4, Img_5, Img_6];


  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div onClick={roleDice} className="w-[200px] h-[200px] cursor-pointer">
        <img
          style={{ width: "100%", height: "100%" }}
          className="cursor-pointer"
          src={diceImages[currentDice - 1]} // ✅ select correct image
          alt={`Dice ${currentDice}`}
        />
      </div>
      <p className="text-xl font-medium">Click on Dice to roll</p>
    </div>
  );
};

export default RoleDice;
