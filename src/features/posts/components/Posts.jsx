import { useEffect } from "react"
import { List, Card, Input, Result } from 'antd';

const { Search } = Input;

const Posts = (props) => {
    useEffect(()=>{
        console.log(`${props.message} Posts`);
    }, [props.message]);

    const getUserName = (userId) => props.users.find((u) => u.id == userId)?.name;
    const getPostComments = (postId) => props.comments.filter((c) => c.postId == postId);

    if(props.error){
        return (
            <Result
                status="404"
                title= "404"
                subTitle= {props.error}
            />    
        )
    }

    return (
        <div>
            <h1>Posts App</h1>
            <Search
                placeholder="Search input"
                value={props.search}
                onChange={(e) => props.onSearchChange(e.target.value)}
            />    
            <List
                grid={{ gutter: 16, column: 4 }}   
                dataSource= {props.posts}
                renderItem= {(post) => (
                    <div>
                        <List.Item key={post.id}>
                            <Card 
                                title={post.title}
                                hoverable
                                onClick={() => props.onPostClick(post.id)}
                            >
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