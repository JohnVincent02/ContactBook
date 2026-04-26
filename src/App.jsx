import Footer from "./components/Footer"
import Header from "./components/Header"
import Home from "./pages/Home"
import Form from"./pages/Form"
import ContactList from"./pages/ContactList"
import { Route, Routes } from "react-router-dom"



function App() {

 

  return (
    <>
<div className="app-container">
       <Header/>
     
  <Routes>
    <Route path="/" element= {<Home/>}/>
      <Route path="/form" element={<Form  />} />
          <Route path="/list" element={<ContactList />} />
   
    
      
  </Routes>
  
       <Footer/>
</div>
    
    </>
  )
}

export default App
