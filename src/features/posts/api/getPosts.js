
export async function getPosts(){
    const res= await fetch("https://jsonplaceholder.typicode.com/posts");
    if(!res.ok){
        throw new Error("Posts not found");
    }
    return res.json();
}