
export async function getPost(id){
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    if(!res.ok){
        throw new Error("Post not found");
    }
    return res.json();
}

export async function getUser(userId){
    const res= await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    if(!res.ok){
        throw new Error("User not found");
    }
    return res.json();
}

export async function getPostComments(id){
    const res= await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
    if(!res.ok){
        throw new Error("Comments not found");
    }
    return res.json();
}