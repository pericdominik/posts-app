import { useEffect } from "react"
import { List } from 'antd';

const Posts = (props) => {
    useEffect(()=>{
        console.log(`${props.message} Posts`);
    }, []);

    const getUserName = (userId) => props.users.find((u) => u.id == userId)?.name;

    return (
        <div>
            <h1>Posts App</h1>
            <List   
                dataSource= {props.posts}
                renderItem= {(post) => (
                        <List.Item key={post.id}>
                            <List.Item.Meta title={post.title} description={getUserName(post.userId)} />
                        </List.Item>
                    )
                }
            />
        </div>        
    )
}

export default Posts;