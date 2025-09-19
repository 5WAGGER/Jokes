import React from 'react'
import Joke from './Joke'

export default function App() {
  return (
    <div id="joke">


      <Joke
        setup="Are you a trash?" 
        punchline="Because I wanna take you out!"

        isGood={true}
      />


      <Joke
        setup="Yo momma so ugly" 
        punchline="That she makes onions cry."
        isGood={true}
      />


      <Joke
        setup="I got my daughter a fridge for her birthday." 
        punchline=" I can't wait to see her face light up when she opens it."

        isGood={false}
      />

      
      

      <Joke
        setup="Why don't pirates travel on mountain roads?" 
        punchline=" Scurvy."
        isGood={false}
      />

      <Joke
        setup="Why do bees stay in the hive in the winter?" 
        punchline="Swarm"
      />


      <Joke punchline="It’s hard to explain puns to kleptomaniacs because 
they always take things literally."
        comments={0}
        
        />



    
      </div>
  )
}
