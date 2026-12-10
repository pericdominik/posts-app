import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import PostsContainer from "../features/posts/components/PostsContainer";
import SinglePostContainer from "../features/single-post/components/SinglePostContainer";


const message = "Hello from";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/posts" />} />
      <Route path="/posts" element={<PostsContainer message={message} />} />
      <Route path="/post/:id" element={<SinglePostContainer message={message} />} />
    </Routes> 
  </BrowserRouter>
)
  

export default App;