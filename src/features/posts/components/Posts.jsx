import { useEffect } from "react"
import { List, Card, Input, Result } from 'antd';

const { Search } = Input;

const Posts = (props) => {
    useEffect(()=>{
        console.log(`${props.message} Posts`);
    }, [props.message]);

    const getUserName = (userId) => props.users.find((u) => u.id === userId)?.name;
    const getPostComments = (postId) => props.comments.filter((c) => c.postId === postId);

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
        <div style={{maxWidth: "85%" , margin: "0 auto", padding:"24px 48px"}}>
            <h1 style={{textAlign:"center"}}>Posts App</h1>
            <Search
                placeholder="Search name, username and email"
                value={props.search}
                onChange={(e) => props.onSearchChange(e.target.value)}
                style={{maxWidth:400, display:"block", margin: "0 auto 24px" }}
            />    
            <List
                grid={{ gutter: 16, column: 4 }}
                loading={props.loading}
                rowKey="id"   
                dataSource= {props.posts}
                renderItem= {(post) => (
                        <List.Item>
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
                    )
                }
            />
        </div>        
    )
}

export default Posts;