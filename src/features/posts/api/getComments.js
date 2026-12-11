
export async function getComments(){
    const res= await fetch("https://jsonplaceholder.typicode.com/comments");
    if(!res.ok){
        throw new Error("Comments not found");
    }
    return res.json();
}