
const Rules = () => {
  return (
    <div className="flex flex-col bg-cyan-100 p-2 rounded-2xl">
      <h1 className="text-xl font-bold">How to play dice game</h1>
      <ul className="mt-2 text-md font-medium">
        <li>Select any number</li>
        <li>Click on dice image</li>
        <li>After click on dice if selected number is equal to dice number then you will get same point as dice</li>
        <li>If you get wrong guess then 2 point will be detected from total</li>
      </ul>
    </div>
  )
}

export default Rules
