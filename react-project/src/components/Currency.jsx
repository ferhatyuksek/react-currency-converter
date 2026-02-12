import React, { useState } from 'react'
import { FaArrowCircleRight } from "react-icons/fa";
import '../currency.css'
import axios from 'axios';
function Currency() {

    const [amount, setAmount]=useState("")
    const [fromCurrency,setFromCurrency]=useState("USD")
    const [toFromCurrency,setToFromCurrency]=useState("TRY")
    const [result, setResult]=useState("0")

    const URL= "https://api.freecurrencyapi.com/v1/latest"
    const KEY = import.meta.env.VITE_CURRENCY_API_KEY;    
    const currencyApi= async ()=>{
        try {
            const res= await axios.get(`${URL}?apikey=${KEY}&base_currency=${fromCurrency}`)
            const rate=(res.data.data[toFromCurrency])
            const calculateResult= (Number(rate) * amount).toFixed(2)
            setResult(calculateResult)
        } catch (error) {
            console.log(error)
        }
    }
    
  return (
    <div className='container'>
        <div>
            <h2 style={{textAlign:"center", letterSpacing:"2px", fontSize:"30px"}}>DOVİZ KURU UYGULAMASI</h2>
        </div>

            <input type="number" className='amount' value={amount} onChange={(e)=> setAmount(e.target.value)} placeholder='Miktar Giriniz'/>
       
     
            <select name="" id="" className='fromCurrency' onChange={(e)=>{setFromCurrency(e.target.value)}}>
                <option value="USD">USD</option>
                <option value="TRY">TRY</option>
                <option value="EUR">EUR</option>
            </select>
            
        <FaArrowCircleRight className='arrowİcon' />

          
            <select name="" id="" className='toFromCurrency' onChange={(e)=>{setToFromCurrency(e.target.value)}}>
                <option value="TRY">TRY</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
            </select>
     

    <input type="number"  className='result' value={result} onChange={(e)=>setResult(e.target.value)}/>

    <div style={{display:"flex" , justifyContent:"center"}}>
        <button onClick={currencyApi} className='turn'>ÇEVİR</button>
    </div>
    </div>
    
  )
}

export default Currency
