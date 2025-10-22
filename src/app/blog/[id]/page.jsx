import { posts } from "../data";

export default async function BlogPost({ params }) {
  const { id } = await params; //  params ek promise hai, await karo

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return <h2>Post not found </h2>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
