// import './App.css'
// import carImg from "./assets/images/car_img.avif"





// function App() {

//   const fullName = "Muhammad Noman"

//   const myFuntion = (a) => {
//     console.log("Running...", a);

//   }



//   return (
//     <div className="main">

//       <h1 style={{ backgroundColor: "black" }}>hello world </h1>

//       <img width={"100%"} src={carImg} alt="" />

//       <h3>{fullName}</h3>

//       <button onClick={() => myFuntion("kashaf")}>Click</button>

//     </div>
//   )
// }

// export default App


// import Button from 'react-bootstrap/Button';
// import Container from 'react-bootstrap/Container';
// import Form from 'react-bootstrap/Form';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';

// import Carousel from 'react-bootstrap/Carousel';

// function App() {
//   return (

//     <div>


//       <Navbar expand="lg" className="bg-success-subtle">
//         <Container fluid>
//           <Navbar.Brand href="#">Navbar scroll</Navbar.Brand>
//           <Navbar.Toggle aria-controls="navbarScroll" />
//           <Navbar.Collapse id="navbarScroll">
//             <Nav
//               className="me-auto my-2 my-lg-0"
//               style={{ maxHeight: '100px' }}
//               navbarScroll
//             >
//               <Nav.Link href="#action1">Home</Nav.Link>
//               <Nav.Link href="#action2">Link</Nav.Link>
//               <NavDropdown title="Link" id="navbarScrollingDropdown">
//                 <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
//                 <NavDropdown.Item href="#action4">
//                   Another action
//                 </NavDropdown.Item>
//                 <NavDropdown.Divider />
//                 <NavDropdown.Item href="#action5">
//                   Something else here
//                 </NavDropdown.Item>
//               </NavDropdown>
//               <Nav.Link href="#" disabled>
//                 Link
//               </Nav.Link>
//             </Nav>
//             <Form className="d-flex">
//               <Form.Control
//                 type="search"
//                 placeholder="Search"
//                 className="me-2"
//                 aria-label="Search"
//               />
//               <Button variant="outline-success">Search</Button>
//             </Form>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>

//       {/* carousel */}


//       <Carousel>
//         <Carousel.Item>
//           {/* <ExampleCarouselImage text="First slide" /> */}
//           <img width={"100%"} src="https://static.tossdown.com/images/a540d7af-570b-4136-aee3-080ea4928f88.webp" alt="" />
//           <Carousel.Caption>
//             <h3>First slide label</h3>
//             <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
//           </Carousel.Caption>
//         </Carousel.Item>
//         <Carousel.Item>
//           {/* <ExampleCarouselImage text="Second slide" /> */}
//           <img width={"100%"} src="https://static.tossdown.com/images/48530090-fbc2-414f-9028-05086a940b88.webp" alt="" />
//           <Carousel.Caption>
//             <h3>Second slide label</h3>
//             <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
//           </Carousel.Caption>
//         </Carousel.Item>
//         <Carousel.Item>
//           {/* <ExampleCarouselImage text="Third slide" /> */}
//           <img width={"100%"} src="https://static.tossdown.com/images/49de878c-0ef7-474a-989f-5bec8dd2ca1b.webp" alt="" />
//           <Carousel.Caption>
//             <h3>Third slide label</h3>
//             <p>
//               Praesent commodo cursus magna, vel scelerisque nisl consectetur.
//             </p>
//           </Carousel.Caption>
//         </Carousel.Item>
//       </Carousel>

//       {/* form  */}


//     </div>
//   );
// }

// export default App;



// import Footer from "./components/Footer";
// import Header from "./components/Header";
// import MaterialCard from "./components/MaterialCard";


// function App() {


//   return (
//     <div>
//       {/* <h1>Header</h1> */}

//       <Header />

//    <div>
//         Hello world
//       </div>


//       <MaterialCard />

//       {/* <h1>Footer</h1> */}
//       <Footer />

//     </div>
//   )
// }

// export default App;


// function Header(props) {

//   console.log(props.fullName);


//   return (
//     <div>
//       <h1>Header {props.fullName}</h1>
//     </div>
//   )
// }

// function Footer() {

//   return (
//     <div>
//       <h1>Footer</h1>
//     </div>
//   )
// }

// function App() {

//   const fullName = "Muhammad Noman khan"

//   return (
//     <div>
//       {/* <h1>{fullName}</h1> */}

//       <Header fullName={fullName}/>
//       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt corporis perspiciatis odio adipisci aperiam, qui doloribus veritatis voluptas temporibus consequuntur quo perferendis, modi numquam totam pariatur sit dolores consectetur repellendus!</p>
//       <Footer />
//     </div>
//   )
// }


// export default App


// import { useState } from "react";


// function App() {

//   const [name, setName] = useState("Noman")


//   return (
//     <div>
//       <h1>{name}</h1>
//       <button onClick={() => setName("Muhammad Noman")}>change Name</button>
//     </div>
//   )
// }

// export default App;
import { useEffect, useState } from "react";
// import Todo from "./components/Todo"
// import Counter from "./components/Counter";
import AppRouter from "./router";
import UserContext from "./context/UserContext";
import ProdcutContext from "./context/ProductContext";

function App() {
  // const [Count ,setCount]=useState(0)

  // Spred Operator

  // const someFruits = ["apple", "banana"]
  // const someFruits2 = ["Orange", "Watermelon"]

  // let AllFruits = []


  // AllFruits = [...someFruits, ...someFruits2]

  // console.log(AllFruits);


  const [count, setCount] = useState(0)

  const [allUser, setAllUser] = useState(["noman", "asad", "ali"])

  const allProducts = [
    {
      id: 1,
      title: "Iphone",
      description: "Apple's current smartphone lineup features six main models, anchored by the newly released foldable and Pro series.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbGUWFBhNv_lxxzZE9_saxLhzhG9rB9vwbtdwWzcAHkw&s=10",
      price: 2000
    },
  ]


  // useEffect(() => {
  //   console.log("Running....");

  // }, [])


  return (
    <div>
      {/* <h1>Count:{Count}</h1>
  <button onClick={() => setCount(Count +1)}>increment</button>
  <button onClick={() => setCount(0)}>reset</button>
  <button onClick={() => setCount(Count -1)} disabled = {Count == 0}>decrement</button> */}
      {/* <Todo /> */}

      {/* 
      <h1>UseEffect</h1>
      <h2>{count}</h2>

      {
        count <= 10 ? <Counter count={count} /> : null
      }
      <button onClick={() => setCount(count + 1)}>click</button>
 */}

      <UserContext.Provider value={{ allUser, setAllUser }}>
        <ProdcutContext.Provider value={allProducts}>
          {/* <Home /> */}
          <AppRouter />
        </ProdcutContext.Provider>
      </UserContext.Provider>

    </div>
  )
}
export default App;


