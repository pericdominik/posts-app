import { useEffect } from "react"
import { List, Card } from 'antd';

const Posts = (props) => {
    useEffect(()=>{
        console.log(`${props.message} Posts`);
    }, []);

    const getUserName = (userId) => props.users.find((u) => u.id == userId)?.name;
    const getPostComments = (postId) => props.comments.filter((c) => c.postId == postId);

    return (
        <div>
            <h1>Posts App</h1>
            <List
                grid={{ gutter: 16, column: 4 }}   
                dataSource= {props.posts}
                renderItem= {(post) => (
                    <div>
                        <List.Item key={post.id}>
                            <Card title={post.title}>
                            <p>{getUserName(post.userId)}</p> 
                                {getPostComments(post.id).map((c)=> (
                                    <p key={c.id}>
                                        {c.name}:
                                    </p>
                                    ))
                                }
                                </Card>
                        </List.Item>
                        </div>
                    )
                }
            />
        </div>        
    )
}

export default Posts;