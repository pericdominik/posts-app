import { useState, useEffect } from "react"
import { getPosts } from "../api/getPosts";
import { getUsers } from "../api/getUsers";
import { getComments } from "../api/getComments";
import Posts from "./Posts";
import { useNavigate } from "react-router"

const PostsContainer = ( props ) => {
    const [posts, setPosts] = useState([]);
    const [ users, setUsers ] = useState([])
    const [comments, setComments] = useState([])
    const [loading, setLoading] = useState(true);

    const [search, setSearch]= useState("");
    const navigate = useNavigate();

    const filteredPosts = posts.filter((post) => {
        const user=users.find((user)=> user.id === post.userId);
        return user.name.toLowerCase().includes(search.toLowerCase());
    })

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
            <Posts message={props.message} posts={filteredPosts} users={users} comments={comments} loading={loading}
                    search={search} onSearchChange={setSearch} onPostClick={(id) => navigate(`/post/${id}`)} />
        </div>
    )
}

export default PostsContainer;