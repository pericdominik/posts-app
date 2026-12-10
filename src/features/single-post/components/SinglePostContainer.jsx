import { useState, useEffect } from "react"
import {getPost, getUser, getComment } from "../api/getSinglePost";
import { useNavigate, useParams } from "react-router"
import SinglePost from "./SinglePost";

const SinglePostContainer = ( props ) => {
    const [post, setPost] = useState([]);
    const [ user, setUser ] = useState([])
    const [comments, setComments] = useState([])
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        fetchData();
    }, [id]);

    async function fetchData() {
        setLoading(false);
        const postData = await getPost(id);
        const userData= await getUser(postData.userId);
        const commentData = await getComment(id);
        setPost(postData);
        setUser(userData);
        setComments(commentData);
        setLoading(false);
    }

    return (
        <div>
            <SinglePost message={props.message} post={post} user={user} comments={comments} loading={loading}
                    onBack={() => navigate("/posts")} />
        </div>
    )
}

export default SinglePostContainer;