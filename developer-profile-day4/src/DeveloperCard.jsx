



export function DeveloperCard({users}){

     console.log(users) 


     return(
         <>
             <div> 
             {users.map((data,index)=>(

                  <div id="details" key={index}>
                    <div>
                    <h3>Name :{data.name}</h3>
                       <p>Role :{data.role}</p>
                       <p>Company :{data.company}</p>
                       <p>Experience :{data.experience}</p>
                       </div>
                  </div>

             ))}
             </div>
          </>
     )       
}