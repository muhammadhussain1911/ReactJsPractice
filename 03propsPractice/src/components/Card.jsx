

const Card = ({title, tags, description, toppings, price, delivery, img}) => {
  return (
    <>
      <div className="ml-2 pb-3 w-fit bg-[#E3D1DD] rounded-4xl">
        <div className="rounded-t-4xl w-fit overflow-hidden"><img className=" w-80 h-70 overflow-x-hidden object-cover" src={img} alt="" /></div>
        <div className="ml-2"> 
          <h1 className="font-bold text-2xl"> {title}</h1>
          <div className="flex gap-3 px-2 font=">
            <p>{tags[0]}</p>
            <p>{tags[1]}</p>
            <p>{tags[2]}</p>
          </div>
          <p>{description}</p>
          <div className="flex gap-2">
            <p>Toppings</p>
            <div className="toppings w-fit px-2 rounded-full border border-gray-500 ">{toppings[0]}</div>
            <div className="toppings w-fit px-2 rounded-full border border-gray-500">{toppings[1]}</div>
          </div>
          <div className="flex my-2 justify-between">
            <div className="w-1/3">
              <p className="font-bold text-xl text-orange-400">${price}</p>
              <p>+${delivery} delivery</p>
              
            </div>
            <button className="mx-2 w-2/3 rounded-full bg-amber-400 font-bold text-xl my-1">Add to Cart</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Card