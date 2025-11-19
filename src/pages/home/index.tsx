

import Layout from "@/components/layout";
import PostCard from "@/components/postCard";
import Stories from "@/components/stories";
import { Input } from "@/components/ui/input";
import { useUserAuth } from "@/context/userAuthContext";
import { getPosts, deletePost } from "@/repository/post.service";
import { DocumentResponse } from "@/types";
import { Search } from "lucide-react";
import * as React from "react";
import {useEffect} from "react";

interface IHomeProps {}

const Home: React.FunctionComponent<IHomeProps> = () => {
  const { user } = useUserAuth();
  const [data, setData] = React.useState<DocumentResponse[]>([]);
  const getAllPost = async () => {
    const response: DocumentResponse[] = (await getPosts()) || [];
    console.log("All post are : ", response);
    setData(response);
  };
  React.useEffect(() => {
    if (user != null) {
      getAllPost();
    }
  }, [user]);

  const handleDeletePost = async (postId: string) => {
    try {
      await deletePost(postId);
      setData(data.filter((post) => post.id !== postId));
      // Update localStorage
      const updatedPosts = data.filter((post) => post.id !== postId);
      if (updatedPosts.length > 0) {
        localStorage.setItem("posts", JSON.stringify(updatedPosts));
      } else {
        localStorage.removeItem("posts");
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Failed to delete post. Please try again.");
    }
  };

  const renderPosts = () => {
    return data.map((item) => {
      return (
        <PostCard
          data={item}
          key={item.id}
          onDelete={handleDeletePost}
          showDeleteButton={true}
        />
      );
    });
  };

  useEffect(() => {
    const saved = localStorage.getItem("posts");
    if (saved) setData(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (data.length > 0) {
      localStorage.setItem("posts", JSON.stringify(data));
    }
  }, [data]);



  return (
    <Layout>

      <div className="flex flex-col">
        <div className="relative mb-6 w-full text-gray-600">
          <Input
            className="border-2 border-gray-300 bg-white h-10 px-5 pr-16 rounded-sm text-base focus:outline-none"
            placeholder="search"
            type="search"
            name="search"
          />

          <button type="submit" className="absolute right-2.5 top-2.5">
            <Search className="w-5 h-5 text-gray-400" />
          </button>

        </div>

        <div className="mb-5 overflow-y-auto">
          <h2 className="mb-5">Stories</h2>
          <Stories />
        </div>
        <div className="mb-5">
          <h2 className="mb-5">Feed</h2>
          <div className="w-full flex justify-center">
            <div className="flex flex-col max-w-sm rounded-sm overflow-hidden">
              {data ? renderPosts() : <div>...Loading</div>}
            </div>
          </div>
        </div>
      </div>

    </Layout>
  );
};

export default Home;
