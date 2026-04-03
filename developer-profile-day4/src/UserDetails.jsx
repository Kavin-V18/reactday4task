import { DeveloperCard } from "./DeveloperCard"

export function UserDetails(){

        let users=[{name:"kavin",role:"trainee",company:"mitrahsoft",experience:"1"},
    {name:"kiran",role:"trainee",company:"mitrahsoft",experience:"1"},
    {name:"dheena",role:"trainee",company:"mitrahsoft",experience:"1"}]

      return(
        <>
        <h1>Developer profile Directory</h1>
          <DeveloperCard users={users}/>

          </>
      )
}