

export default  function Logger(Component){

     return function Wrapped(props){
        console.log("component rendered")

        return <Component{...props}/>
           
     }

        
}