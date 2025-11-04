// import { useState } from "react";
// import Header from "./components/Header.jsx";
// import Result from "./components/Result.jsx";
// import UserInput from "./components/UserInput.jsx";
// function App() {

  
//   const [UserInput , setUserInput] = useState({
//     initialInvestment: 10000,
//     annualInvestment: 1200,
//     expectedReturn: 6,
//     duration: 10,
//   });

//   function handleChange(inputIdentifier, newValue) {
//     setUserInput((prevUserInput) => {
//       return {
//         ...prevUserInput,
//         [inputIdentifier]: newValue,
//       };
//     });
//   }

//   return (
//     <>
//       <Header />
//       <UserInput userInput={UserInput} onChange={handleChange} />
     
//     </>
//   );
// }

// export default App;
import { useState } from "react";
import Header from "./components/Header.jsx";
import Result from "./components/Result.jsx";
import UserInput from "./components/UserInput.jsx";

function App() {
  const [userInputState, setUserInput] = useState({
    initialInvestment: 5000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 5,
  });

  const inputIsValid = userInputState.duration >=1 ;

  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [inputIdentifier]: +newValue,
      };
    });
  }

  return (
    <>
      <Header />
      <UserInput userInput={userInputState} onChange={handleChange} />
      {!inputIsValid && <p className="center"> please enter a duration greater than zero.</p>}
      { inputIsValid && <Result input={userInputState} />}
    </>
  )
}

export default App;
