const NumberSelector = ({ selectedNumber, setselectedNumber, error, setError }) => {
  const arrayNumber = [1, 2, 3, 4, 5, 6];

  const numberHandler = (value) => {
    setselectedNumber(value)
    setError("")
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <p className="self-end mb-1 font-medium text-lg text-red-500">{error}</p>
      <div className="flex items-center justify-center gap-2">
        {arrayNumber.map((value, i) => {
          const isSelected = value === selectedNumber;
          return (
            <div
              className="w-[72px] h-[72px] flex items-center justify-center border-1 rounded-sm text-2xl font-medium cursor-pointer select-none"
              key={i}
              onClick={() => numberHandler(value)}
              style={{
                backgroundColor: isSelected ? "black" : "white",
                color: !isSelected ? "black" : "white",
              }}
            >
              {value}
            </div>
          );
        })}
      </div>
      <p className="text-xl font-bold self-end">Select Number</p>
    </div>
  );
};

export default NumberSelector;
