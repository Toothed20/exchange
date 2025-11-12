import { useState, useEffect } from 'react'
import axios from 'axios'

const App =() =>{
  const [value, setvalue] = useState('')
  const [rates, setRates] = useState({})
  const [moneda, setmoneda] = useState(null)

  const handleChange = (event) => {
    setvalue(event.target.value)
    console.log('Change', value);
    
  }
  const onSubmit = (event) =>{
    event.preventDefault()
    setmoneda(value)
    console.log('submit', moneda);
    
  }

  useEffect( ()=>{
    console.log('Effect activado, la moneda es: ', moneda);
    if (moneda) {
      axios
      .get(`https://v6.exchangerate-api.com/v6/9d84b58f3a17a1558a0f3903/latest/${moneda}`)
      .then(response => {
        setRates(response.data.conversion_rates)
      })
      
    }
  },[moneda])
  
  return(
    <div>
      <form onSubmit={onSubmit}>
        moneda: <input value={value} onChange={handleChange}/>
        <button type='submit'>Buscar divisas</button>
      </form>
      <pre>
        {JSON.stringify(rates, null, 2)}
      </pre>
    </div>
  )
}


export default App
