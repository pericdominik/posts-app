import { useState, useEffect } from "react"
import { getPosts } from "../api/getPosts";
import { getUsers } from "../api/getUsers"
import Posts from "./Posts";

const PostsContainer = ( props ) => {
    const [posts, setPosts] = useState([]);
    const [loadingPosts, setLoadingPosts] = useState(true);
    const [ users, setUsers ] = useState([])
    const [loadingUsers, setLoadingUsers] = useState(true);

    useEffect(() => {
        console.log(`${props.message} PostsContainer`);
        fetchPosts();
    }, []);

    async function fetchPosts(){
        const data = await getPosts();
        setPosts(data);
        setLoadingPosts(false);
    }

    useEffect(() => {
        console.log(`${props.message} PostsContainer`);
        fetchUsers();
    }, []);

    async function fetchUsers(){
        const data = await getUsers();
        setUsers(data);
        setLoadingUsers(false);
    }

    const loading= loadingPosts || loadingUsers;
    
    return (
        <div>
            <Posts message={props.message} posts={posts} users={users} loading={loading} />
        </div>
    )
}

export default PostsContainer;