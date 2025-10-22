import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import { posts } from "./blog/data";

export default function Home() {
  return (
    <div>
      <h1>Welcome to my Blog</h1>
      <h3>All Posts:</h3>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
