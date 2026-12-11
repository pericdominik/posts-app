import { useEffect } from "react"
import { Card, Button, Spin, Result } from 'antd';


const SinglePost = (props) => {
    useEffect(()=>{
        console.log(`${props.message} SinglePost`);
    }, []);

    if(props.error){
        return (
            <Result
                status="404"
                title= "404"
                subTitle= {props.error}
                extra={<Button type="primary" onClick={props.onBack}>Back Home</Button>}
            />    
        )
    }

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