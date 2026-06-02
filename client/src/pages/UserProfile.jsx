import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import BlogCard from "../components/BlogCard";

function UserProfile() {

    const { id } = useParams();

    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetchUser();
    }, [id]);

    const fetchUser = async () => {
        try {

            const res = await axios.get(
                `http://localhost:5000/api/auth/user/${id}`
            );

            setUser(res.data.user);
            setPosts(res.data.posts);

        } catch (error) {
            console.log(error);
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-black text-white flex justify-center items-center">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white px-6 py-14">

            <div className="max-w-6xl mx-auto">

                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-10">

                    <h1 className="text-4xl font-bold mb-3">
                        {user.username}
                    </h1>

                    <p className="text-gray-400">
                        {user.email}
                    </p>

                    <p className="text-purple-400 mt-3">
                        {posts.length} Posts Published
                    </p>

                </div>

                <h2 className="text-3xl font-bold mb-8">
                    Published Posts
                </h2>

                {posts.length === 0 ? (
                    <p className="text-gray-500">
                        No posts yet.
                    </p>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8">

                        {posts.map((post) => (
                            <BlogCard
                                key={post._id}
                                blog={{
                                    id: post._id,
                                    title: post.title,
                                    summary: post.content,
                                    author: user.username,
                                    userId: user._id,
                                    category: "Slate",
                                }}
                            />
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

export default UserProfile;