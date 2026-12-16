// Posts mit loading, error und AbortController
import { useEffect, useState } from "react";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const Posts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const getPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Failed to fetch posts");
        const data: Post[] = await res.json();
        setPosts(data);
        setLoading(false);
      } catch (error: unknown) {
        if (error instanceof Error && error.name !== "AbortError") {
          setLoading(false);
        }
      }
    };
    getPosts();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  return (
    <ul>
      {posts.map((p) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
};

export default Posts;
