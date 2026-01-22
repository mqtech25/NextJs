 async function Export() {
   const data = await fetch("https://jsonplaceholder.typicode.com/todos/1",{
    cache:"no-store"
   })

   return data.json();
 }
 
 export default async function About(){
    let apiData = await Export();
    return(
        <h1>About Page</h1>
    )
}