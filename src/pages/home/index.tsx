//
//
// import Layout from "@/components/layout";
// import PostCard from "@/components/postCard";
// import Stories from "@/components/stories";
// import { Input } from "@/components/ui/input";
// import { useUserAuth } from "@/context/userAuthContext";
// import { getPosts } from "@/repository/post.service";
// import { DocumentResponse } from "@/types";
// import { Search } from "lucide-react";
// import * as React from "react";
// import { useEffect, useState, useCallback } from "react";
//
// interface IHomeProps {}
//
// const Home: React.FunctionComponent<IHomeProps> = () => {
//   const { user } = useUserAuth();
//   const [data, setData] = useState<DocumentResponse[]>([]);
//   const [isLoaded, setIsLoaded] = useState(false);
//
//   // ✅ 1. Завантаження постів з бази
//   const getAllPost = useCallback(async () => {
//     try {
//       const response: DocumentResponse[] = (await getPosts()) || [];
//       console.log("All posts:", response);
//
//       // Якщо отримали з бекенду — зберігаємо і в state, і в localStorage
//       if (response.length > 0) {
//         setData(response);
//         localStorage.setItem("posts", JSON.stringify(response));
//       }
//
//       setIsLoaded(true);
//     } catch (err) {
//       console.error("Error fetching posts:", err);
//       setIsLoaded(true);
//     }
//   }, []);
//
//   // ✅ 2. При першому завантаженні — беремо з localStorage (офлайн кеш)
//   useEffect(() => {
//     const saved = localStorage.getItem("posts");
//     if (saved) {
//       try {
//         const parsed = JSON.parse(saved);
//         if (Array.isArray(parsed)) {
//           setData(parsed);
//         }
//       } catch (err) {
//         console.error("Invalid cached posts:", err);
//         localStorage.removeItem("posts");
//       }
//     }
//     setIsLoaded(true);
//   }, []);
//
//   // ✅ 3. Якщо є користувач — оновлюємо пости з бази
//   useEffect(() => {
//     if (user) {
//       getAllPost();
//     }
//   }, [user, getAllPost]);
//
//   // ✅ 4. Рендер постів
//   const renderPosts = () => {
//     if (!data || data.length === 0)
//       return <div className="text-center text-gray-500">No posts yet.</div>;
//
//     return data.map((item) => <PostCard data={item} key={item.id} />);
//   };
//
//   return (
//       <Layout>
//         <div className="flex flex-col">
//           {/* 🔍 Пошук */}
//           <div className="relative mb-6 w-full text-gray-600">
//             <Input
//                 className="border-2 border-gray-300 bg-white h-10 px-5 pr-16 rounded-sm text-base focus:outline-none"
//                 placeholder="Search"
//                 type="search"
//                 name="search"
//             />
//             <button type="submit" className="absolute right-2.5 top-2.5">
//               <Search className="w-5 h-5 text-gray-400" />
//             </button>
//           </div>
//
//           {/* 🧩 Stories */}
//           <div className="mb-5 overflow-y-auto">
//             <h2 className="mb-5 font-semibold">Stories</h2>
//             <Stories />
//           </div>
//
//           {/* 🖼️ Feed */}
//           <div className="mb-5">
//             <h2 className="mb-5 font-semibold">Feed</h2>
//             <div className="w-full flex justify-center">
//               <div className="flex flex-col max-w-sm rounded-sm overflow-hidden">
//                 {!isLoaded ? (
//                     <div className="text-center text-gray-500">Loading...</div>
//                 ) : (
//                     renderPosts()
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </Layout>
//   );
// };
//
// export default Home;
//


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
