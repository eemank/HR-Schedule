

const Card = ({icon,number,text}) => {
  return (
    <div className="bg-white rounded-xl shadow p-5 sm:p-9 flex flex-col items-center text-center">
        <div className="text-gray-500 mb-2 sm:mb-3">{icon}</div>
        <h2 className="text-2xl sm:text-3xl font-bold">{number}</h2>
        <p className="text-sm sm:text-base text-gray-500">{text}</p>
      
    </div>
  )
}

export default Card
