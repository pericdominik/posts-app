import { useEffect } from "react"
import { Card, Button, Spin } from 'antd';


const SinglePost = (props) => {
    useEffect(()=>{
        console.log(`${props.message} Posts`);
    }, []);

    if (props.loading || !props.post) return <Spin />
    return (
        <div>
            <Button onClick={props.onBack}>Natrag</Button>
            <Card title={props.post.title}>
                <p><b>{props.user.name}</b></p>
                <h3>Komentari</h3>
                {props.comments.map((comment) => (
                    <p key={comment.id}>
                        <b>{comment.name}:</b>
                    </p>                
                ))}
            </Card>
        </div>    
    )
}
                            

export default SinglePost;