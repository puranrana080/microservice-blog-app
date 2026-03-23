import PostCreate from "./components/PostCreate";
import PostList from "./components/PostList";
const App = ()=>{
  return (
    <div className="container">
      <h1>Welcome to my Blog App!</h1>
      <p>This is a simple React application.</p>
      <hr />
      <h2>Create a New Post</h2>
      <PostCreate />
      <hr />
      <h1>Posts</h1>
      <PostList/>

    </div>
  );

}

export default App;