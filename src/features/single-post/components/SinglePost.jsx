import { useEffect } from "react"
import { Card, Button, Spin, Result, Col, Row } from 'antd';


const SinglePost = (props) => {
    useEffect(()=>{
        console.log(`${props.message} SinglePost`);
    }, [props.message]);

    if(props.error){
        return (
            <Result
                status="404"
                title= "404"
                subTitle= {props.error}
                extra={<Button type="primary" onClick={props.onBack}>Back to posts</Button>}
            />    
        )
    }

    if (props.loading || !props.post) return <Spin />

    return (
        <div style={{maxWidth: "85%" , margin: "0 auto", padding:"24px 48px"}}>
            <h1 style={{textAlign:"center"}}>Post details</h1>
            <Card title={props.post.title} extra={<Button onClick={props.onBack}>Back to posts</Button>} >
                <p>Author: {props.user?.name}</p>
                <p>{props.post.body}</p>
            </Card>

            <h3>Comments</h3>
            {props.comments.map((comment) => (
              <Card key={comment.id} size="small" style={{marginBottom: 8}}>
              <p>{comment.name} {comment.email}</p>
              <p>{comment.body}</p>
              </Card>      
            ))}        
        </div>    
    )
}
                            

export default SinglePost;