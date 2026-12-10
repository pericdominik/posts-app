import { useState, useEffect } from "react"
import { getPosts } from "../api/getPosts";
import { getUsers } from "../api/getUsers";
import { getComments } from "../api/getComments";
import Posts from "./Posts";

const PostsContainer = ( props ) => {
    const [posts, setPosts] = useState([]);
    const [ users, setUsers ] = useState([])
    const [comments, setComments] = useState([])
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log(`${props.message} PostsContainer`);
        Promise.all([
            getPosts(),
            getUsers(),
            getComments()
        ]).then(([postsData, userData, commentsData]) => {
            setPosts(postsData);
            setUsers(userData);
            setComments(commentsData);
            setLoading(false);
        })
    }, []);
 
    return (
        <div>
            <Posts message={props.message} posts={posts} users={users} comments={comments} loading={loading} />
        </div>
    )
}

export default PostsContainer;