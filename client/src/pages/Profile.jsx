import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "../components/BlogCard";

function Profile() {
    const [profile, setProfile] = useState(null);
    const [savedPosts, setSavedPosts] = useState([]);
    const [myPosts, setMyPosts] = useState([]);
    const [activeTab, setActiveTab] = useState("myposts");

    useEffect(() => {
        fetchProfile();
        fetchSavedPosts();
        fetchMyPosts();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.get(
                "http://localhost:5000/api/auth/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setProfile(res.data);

        } catch (error) {
            console.log(error);
        }
    };

    const fetchSavedPosts = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.get(
                "http://localhost:5000/api/auth/saved-posts",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setSavedPosts(res.data);

        } catch (error) {
            console.log(error);
        }
    };

    const fetchMyPosts = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.get(
                "http://localhost:5000/api/posts/user/my-posts",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setMyPosts(res.data);

        } catch (error) {
            console.log(error);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "/login";
    };

    if (!profile) {
        return (
            <div className="min-h-screen bg-black text-white flex justify-center items-center">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white px-6 py-14">

            <div className="max-w-6xl mx-auto">

                {/* Profile Card */}

                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-10">

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">

                        <div>

                            <div className="w-24 h-24 rounded-full bg-purple-600 flex items-center justify-center text-4xl font-bold mb-4">
                                {profile.username.charAt(0).toUpperCase()}
                            </div>

                            <h1 className="text-4xl font-bold">
                                {profile.username}
                            </h1>

                            <p className="text-gray-400 mt-2">
                                {profile.email}
                            </p>

                        </div>

                        <button
                            onClick={logout}
                            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl mt-6 md:mt-0"
                        >
                            Logout
                        </button>

                    </div>

                    {/* Stats */}

                    <div className="grid grid-cols-3 gap-6 mt-10">

                        <div className="bg-zinc-800 rounded-2xl p-5 text-center">

                            <h2 className="text-3xl font-bold text-purple-400">
                                {myPosts.length}
                            </h2>

                            <p className="text-gray-400">
                                Posts
                            </p>

                        </div>

                        <div className="bg-zinc-800 rounded-2xl p-5 text-center">

                            <h2 className="text-3xl font-bold text-purple-400">
                                {savedPosts.length}
                            </h2>

                            <p className="text-gray-400">
                                Saved
                            </p>

                        </div>

                        <div className="bg-zinc-800 rounded-2xl p-5 text-center">

                            <h2 className="text-3xl font-bold text-purple-400">
                                {new Date(profile.createdAt).getFullYear()}
                            </h2>

                            <p className="text-gray-400">
                                Joined
                            </p>

                        </div>

                    </div>

                </div>

                {/* Tabs */}

                <div className="flex gap-4 mb-10">

                    <button
                        onClick={() => setActiveTab("myposts")}
                        className={`px-6 py-3 rounded-xl ${activeTab === "myposts"
                            ? "bg-purple-600"
                            : "bg-zinc-800"
                            }`}
                    >
                        My Posts
                    </button>

                    <button
                        onClick={() => setActiveTab("saved")}
                        className={`px-6 py-3 rounded-xl ${activeTab === "saved"
                            ? "bg-purple-600"
                            : "bg-zinc-800"
                            }`}
                    >
                        Saved Posts
                    </button>

                </div>

                {/* My Posts */}

                {activeTab === "myposts" && (

                    myPosts.length === 0 ? (
                        <p className="text-gray-400">
                            No posts yet.
                        </p>
                    ) : (
                        <div className="grid md:grid-cols-3 gap-8">

                            {myPosts.map((post) => (
                                <BlogCard
                                    key={post._id}
                                    blog={{
                                        id: post._id,
                                        title: post.title,
                                        summary: post.content,
                                        author: "You",
                                        category: "Slate",
                                    }}
                                />
                            ))}

                        </div>
                    )

                )}

                {/* Saved Posts */}

                {activeTab === "saved" && (

                    savedPosts.length === 0 ? (
                        <p className="text-gray-400">
                            No saved posts.
                        </p>
                    ) : (
                        <div className="grid md:grid-cols-3 gap-8">

                            {savedPosts.map((post) => (
                                <BlogCard
                                    key={post._id}
                                    blog={{
                                        id: post._id,
                                        title: post.title,
                                        summary: post.content,
                                        author:
                                            post.user?.username || "Anonymous",
                                        category: "Saved",
                                    }}
                                />
                            ))}

                        </div>
                    )

                )}

            </div>

        </div>
    );
}

export default Profile;