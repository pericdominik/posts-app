import PostsContainer from "./features/posts/components/PostsContainer";

const message = "Hello from";

const App = () => {
  return(
    <div>
      <PostsContainer message={message} />
    </div>
  )
}

export default App;