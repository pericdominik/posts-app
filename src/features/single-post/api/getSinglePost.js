
export async function getPost(id){
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    return res.json();
}

export async function getUser(userId){
    const res= await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    return res.json();
}

export async function getComment(id){
    const res= await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
    return res.json();
}