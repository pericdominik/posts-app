import { useState, useEffect } from "react"
import {getPost, getUser, getPostComments } from "../api/getSinglePost";
import { useNavigate, useParams } from "react-router"
import SinglePost from "./SinglePost";

const SinglePostContainer = ( props ) => {
    const [post, setPost] = useState(null);
    const [user, setUser ] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        console.log(`${props.message} SinglePostContainer`);
    }, [props.message])

    useEffect(() => {
        async function fetchData(){
            setLoading(true);
            setError(null);
            try{
                const postData = await getPost(id);
                const [userData, commentData] = await Promise.all([
                    getUser(postData.userId),
                    getPostComments(id),
                ]);
                setPost(postData);
                setUser(userData);
                setComments(commentData);
            } catch(err){
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchData()
    }, [id]);

    return (
        <div>
            <SinglePost message={props.message} post={post} user={user} comments={comments} loading={loading}
                        error={error} onBack={() => navigate("/posts")} />
        </div>
    );
};

export default SinglePostContainer;