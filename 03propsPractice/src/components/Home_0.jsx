import Card from './Card';

const icecreamData = [
  {
    id: 1,
    title: "Vanilla Ice Cream",
    tags: ["Vegan", "Gluten Free", "Organic"],
    description: "Classic vanilla made with real beans.",
    toppings: ["Choco Chips", "Nuts"],
    price: 10.0,
    delivery: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyI3NTIwjBhRy0zGRY982mLEy_PAm1GT0UUw&s"
  },
  {
    id: 2,
    title: "Chocolate Ice Cream",
    tags: ["Sugar Free", "Dairy Free", "Healthy"],
    description: "Rich chocolate with premium cocoa.",
    toppings: ["Brownie Bits", "Almonds"],
    price: 12.0,
    delivery: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiZk6y6XUo9PmzRznDPjVP3vlanjyaL_chlw&s"
  },
  {
    id: 3,
    title: "Strawberry Ice Cream",
    tags: ["Organic", "Fresh", "Low Fat"],
    description: "Fresh strawberry chunks inside.",
    toppings: ["Strawberry", "Choco Chips"],
    price: 9.0,
    delivery: 1,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK7T3Uq6gBhaaco60YxNG56C6rLY-ClQOGZQ&s"
  },
  {
    id: 4,
    title: "Mint Ice Cream",
    tags: ["Sugar Free", "Fresh", "Vegan"],
    description: "Refreshing mint with choco chips.",
    toppings: ["Mint Leaves", "Choco Chips"],
    price: 11.0,
    delivery: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlEGrN1J7KEnPAQXEC4C-UKO09wlfzBp1f8w&s"
  },
  {
    id: 5,
    title: "Mango Ice Cream",
    tags: ["Seasonal", "Fresh", "Organic"],
    description: "Made with pure mango pulp.",
    toppings: ["Mango Cubes", "Cream"],
    price: 13.0,
    delivery: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY0TiqDqNHEIwOsdZ5F4IbaUrJpAM2PYkkag&s"
  },
  {
    id: 6,
    title: "Coffee Ice Cream",
    tags: ["Caffeine", "Premium", "Low Sugar"],
    description: "Coffee-flavored treat for caffeine lovers.",
    toppings: ["Chocolate Sauce", "Nuts"],
    price: 12,
    delivery: 3,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA4F2gZidrNWH_iPuypbfzcDFKGRuy-6CaTw&s"
  },
  {
    id: 7,
    title: "Caramel Ice Cream",
    tags: ["Sweet", "Creamy", "Organic"],
    description: "Salted caramel with buttery texture.",
    toppings: ["Caramel Drizzle", "Wafers"],
    price: 14,
    delivery: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_O83b6Iz7Em_io55foshvXMbUUzarX6j6qA&s"
  },
  {
    id: 8,
    title: "Pistachio Ice Cream",
    tags: ["Dry Fruit", "Premium", "Healthy"],
    description: "Loaded with roasted pistachios.",
    toppings: ["Pista Crumbs", "Cream"],
    price: 15,
    delivery: 3,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu_CXipj7coguE-J25NdIPNSvvImPLFCuGDQ&s"
  },
  {
    id: 9,
    title: "Blueberry Ice Cream",
    tags: ["Fresh", "Organic", "Vegan"],
    description: "Real blueberry chunks included.",
    toppings: ["Blueberry Syrup", "Nuts"],
    price: 11,
    delivery: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9EnijK18bPGHkUh_4kgnWyin_uGeQjtCkXg&s"
  },
  {
    id: 10,
    title: "Cookie Dough Ice Cream",
    tags: ["Kids Favorite", "Sweet", "Creamy"],
    description: "Loaded with cookie dough chunks.",
    toppings: ["Cookie Bits", "Choco Chips"],
    price: 14,
    delivery: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3P0y08XD2zZGw4yla-yIv7R1KwcDvtUYqZQ&s"
  },
  {
    id: 11,
    title: "Butterscotch Ice Cream",
    tags: ["Crunchy", "Sweet", "Premium"],
    description: "Brown sugar and butter flavor.",
    toppings: ["Crunch", "Syrup"],
    price: 10,
    delivery: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLvq5EcBdg6L97F2QNUSpHbFanpo-0NxVacA&s"
  },
  {
    id: 12,
    title: "Black Currant Ice Cream",
    tags: ["Fruity", "Organic", "Popular"],
    description: "Strong blackcurrant taste.",
    toppings: ["Jelly Cubes", "Cream"],
    price: 13,
    delivery: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7FgSp1gecFKhmPQ3G9u3ia3a_i1RIM1Cqgw&s"
  }
];


const Home = () => {
  return (
    <div>
      {icecreamData.map((item)=>(
        <Card key={item.id} {...item}/>
      ))}
    </div>
  )
}

export default Home