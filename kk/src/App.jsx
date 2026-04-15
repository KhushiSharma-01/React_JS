import React from 'react'
import "./App.css"
// import About,{Demo} from "./components/About"
// import Parent from './propsPassing/parent'
// import Child from './propsPassing/child'
// import IfElseComp from './ConceptComponent/IfElseComp'
// import UseStateOne from './Hooks/UseStateOne'
import ShowHide from './ShowHide'
import FormHandling from './Hooks/FormHandling'
import ToDoList from './Hooks/ToDoList'
import DarkLight from './Hooks/DarkLight'



const App = () => {
  function  Alert(){
      alert("Alert")
    }
  return (
    
    <>
  {/* <Parent/>
  <Child name={'Khushi'}/>
  <button onClick={Alert}>Click me</button> */}
    {/* <IfElseComp/>
    <UseStateOne/> */}
    <ShowHide/>
    <FormHandling/>
    <ToDoList/>
    <DarkLight/>
    </>
  )
}

export default App