import React from 'react'
import Demo from './Demo'

function Card({data}) {

  
  return (
    <div className='cardContainer'>
       {
        data.map((cartItem,index)=>{
            if(!cartItem.urlToImage){
                return null
            }
            else{
                return(
                    <div className='card' key={index}>
                        <img src={cartItem.urlToImage} alt='img' />
                        <div className='content'>
                         <a className='title ' onClick={()=>window.open(cartItem.url)}>{cartItem.title.slice(0,40)}</a>
                        <p >{cartItem.description.slice(0,150)}</p>
                    
                       <button onClick={()=>window.open(cartItem.url)}>Read More</button>
                  
                     </div>
                   
                 </div>
                )
            }
            
        })
       }

    </div>
   
  )
}

export default Card



