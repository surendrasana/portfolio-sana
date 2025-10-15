import React from "react";
import ReactMarkdown from "react-markdown";

const posts = [
  {file: "/content/posts/motion-for-focus.md?raw"},
  {file: "/content/posts/six-pages.md?raw"},
  {file: "/content/posts/bootstrap-motion.md?raw"},
  {file: "/content/posts/ui-ux-principles.md?raw"},
  {file: "/content/posts/responsive-bootstrap.md?raw"},
  {file: "/content/posts/react-portfolio-setup.md?raw"},
  {file: "/content/posts/seo-basics.md?raw"},
];

export default function Blog(){
  return (
    <main className="section">
      <div className="container">
        <h1 className="fw-bold mb-4">Articles</h1>
        <div className="row g-4">
          {posts.map((p,i)=>(
            <Post key={i} src={p.file} />
          ))}
        </div>
      </div>
    </main>
  );
}

function Post({src}){
  const [md, setMd] = React.useState("");
  React.useEffect(()=>{
    import(/* @vite-ignore */ src).then(m => setMd(m.default || m));
  }, [src]);
  return (
    <div className="col-md-6 col-lg-4">
      <article className="card-neo p-4 h-100">
        <ReactMarkdown>{md}</ReactMarkdown>
      </article>
    </div>
  );
}
