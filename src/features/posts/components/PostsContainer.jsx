import { useState, useEffect } from "react"
import { getPosts } from "../api/getPosts";
import Posts from "./Posts";

const PostsContainer = ( props ) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log(`${props.message} PostsContainer`);
        fetchPosts();
    }, []);

    async function fetchPosts(){
        const data = await getPosts();
        setPosts(data);
        setLoading(false);
    }

    return (
        <div>
            <Posts message={props.message} posts={posts} loading={loading} />
        </div>
    )
}

export default PostsContainer;