
import { db } from "@/firebaseConfig";
import { Post, DocumentResponse, PostUpdate, ProfileInfo } from "@/types";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

const COLLECTION_NAME = "posts";

// --- Створення нового поста ---
export const createPost = (post: Post) => {
  return addDoc(collection(db, COLLECTION_NAME), post);
};

// --- Отримати всі пости, відсортовані за датою ---
export const getPosts = async (): Promise<DocumentResponse[] | void> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("date", "desc"));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.log("No posts found");
      return;
    }

    const tempArr: DocumentResponse[] = [];
    querySnapshot.forEach((docItem) => {
      const data = docItem.data() as Post;
      tempArr.push({ id: docItem.id, ...data });
    });

    return tempArr;
  } catch (error) {
    console.error("Error fetching posts:", error);
  }
};

// --- Отримати пости конкретного користувача ---
export const getPostByUserId = (userId: string) => {
  const q = query(collection(db, COLLECTION_NAME), where("userId", "==", userId));
  return getDocs(q);
};

// --- Отримати пост за ID ---
export const getPost = (id: string) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  return getDoc(docRef);
};

// --- Видалити пост ---
export const deletePost = (id: string) => {
  return deleteDoc(doc(db, COLLECTION_NAME, id));
};

// --- Оновити лайки на пості ---
export const updateLikesOnPost = (id: string, userlikes: string[], likes: number) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  const updates: PostUpdate = {
    likes,
    userlikes,
  };
  return updateDoc(docRef, updates as any);
};

// --- Оновити username та photoURL на всіх постах користувача ---
export const updateUserInfoOnPosts = async (profileInfo: ProfileInfo): Promise<void> => {
  try {
    const userId = profileInfo.user?.uid;
    if (!userId) return;

    const updates: PostUpdate = {};
    if (profileInfo.displayName) updates.username = profileInfo.displayName;
    if (profileInfo.photoURL) updates.photoURL = profileInfo.photoURL;

    if (!updates.username && !updates.photoURL) return;

    const q = query(collection(db, COLLECTION_NAME), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.log("The user doesn't have any post");
      return;
    }

    for (const document of querySnapshot.docs) {
      const docRef = doc(db, COLLECTION_NAME, document.id);
      await updateDoc(docRef, updates as any);
    }
  } catch (error) {
    console.error("Error updating user info on posts:", error);
  }
};



//
//
//
// import { db } from "@/firebaseConfig";
// import { DocumentResponse, Post, ProfileInfo , PostUpdate} from "@/types";
// import {
//   addDoc,
//   collection,
//   deleteDoc,
//   doc,
//   getDoc,
//   getDocs,
//   orderBy,
//   query,
//   updateDoc,
//   where,
// } from "firebase/firestore";
//
//
// const COLLECTION_NAME = "posts";
//
// // Створення поста
// export const createPost = async (post: Post): Promise<DocumentResponse | null> => {
//   try {
//     const docRef = await addDoc(collection(db, COLLECTION_NAME), post);
//     return { id: docRef.id, ...post };
//   } catch (error) {
//     console.error("Error creating post:", error);
//     return null;
//   }
// };
//
// // Отримання всіх постів
// export const getPosts = async (): Promise<DocumentResponse[]> => {
//   try {
//     const q = query(collection(db, COLLECTION_NAME), orderBy("date", "desc"));
//     const querySnapshot = await getDocs(q);
//     const posts: DocumentResponse[] = querySnapshot.docs.map((doc) => ({
//       id: doc.id,
//       ...(doc.data() as Post),
//     }));
//     return posts;
//   } catch (error) {
//     console.error("Error getting posts:", error);
//     return [];
//   }
// };
//
// // Отримання постів певного користувача
// export const getPostByUserId = async (userId: string): Promise<DocumentResponse[]> => {
//   try {
//     const q = query(collection(db, COLLECTION_NAME), where("userId", "==", userId));
//     const querySnapshot = await getDocs(q);
//     return querySnapshot.docs.map((doc) => ({ id: doc.id, ...(doc.data() as Post) }));
//   } catch (error) {
//     console.error("Error getting posts by user ID:", error);
//     return [];
//   }
// };
//
// // Отримання одного поста за ID
// export const getPost = async (id: string): Promise<DocumentResponse | null> => {
//   try {
//     const docRef = doc(db, COLLECTION_NAME, id);
//     const docSnap = await getDoc(docRef);
//     if (docSnap.exists()) {
//       return { id: docSnap.id, ...(docSnap.data() as Post) };
//     } else {
//       console.warn("No such post with ID:", id);
//       return null;
//     }
//   } catch (error) {
//     console.error("Error getting post:", error);
//     return null;
//   }
// };
//
// // Видалення поста
// export const deletePost = async (id: string): Promise<boolean> => {
//   try {
//     await deleteDoc(doc(db, COLLECTION_NAME, id));
//     return true;
//   } catch (error) {
//     console.error("Error deleting post:", error);
//     return false;
//   }
// };
//
// // Оновлення лайків на пості
// export const updateLikesOnPost = async (
//     id: string,
//     userlikes: string[],
//     likes: number
// ): Promise<boolean> => {
//   try {
//     const docRef = doc(db, COLLECTION_NAME, id);
//     await updateDoc(docRef, { likes, userlikes });
//     return true;
//   } catch (error) {
//     console.error("Error updating likes:", error);
//     return false;
//   }
// };
//
// // Оновлення інформації користувача у всіх його постах
// export const updateUserInfoOnPosts = async (profileInfo: ProfileInfo): Promise<void> => {
//   try {
//     const userId = profileInfo.user?.uid;
//     if (!userId) return;
//
//     // Використовуємо PostUpdate для оновлення Firestore
//     const updates: PostUpdate = {};
//     if (profileInfo.displayName) updates.username = profileInfo.displayName;
//     if (profileInfo.photoURL) updates.photoURL = profileInfo.photoURL;
//
//     if (!updates.username && !updates.photoURL) return;
//
//     const q = query(collection(db, COLLECTION_NAME), where("userId", "==", userId));
//     const querySnapshot = await getDocs(q);
//
//     for (const document of querySnapshot.docs) {
//       const docRef = doc(db, COLLECTION_NAME, document.id);
//       await updateDoc(docRef, updates); // тепер TS знає тип
//     }
//   } catch (error) {
//     console.error("Error updating user info on posts:", error);
//   }
// };



// import { db } from "@/firebaseConfig";
// import { DocumentResponse, Post, ProfileInfo } from "@/types";
// import {
//   addDoc,
//   collection,
//   deleteDoc,
//   doc,
//   getDoc,
//   getDocs,
//   orderBy,
//   query,
//   updateDoc,
//   where,
// } from "firebase/firestore";
//
// const COLLECTION_NAME = "posts";
//
// export const createPost = (post: Post) => {
//   return addDoc(collection(db, COLLECTION_NAME), post);
// };
//
// export const getPosts = async () => {
//   try {
//     const q = query(collection(db, COLLECTION_NAME), orderBy("date", "desc"));
//     const querySnapshot = await getDocs(q);
//     const tempArr: DocumentResponse[] = [];
//     if (querySnapshot.size > 0) {
//       querySnapshot.forEach((doc) => {
//         const data = doc.data() as Post;
//         const responseObj: DocumentResponse = {
//           id: doc.id,
//           ...data,
//         };
//         tempArr.push(responseObj);
//       });
//       return tempArr;
//     } else {
//       console.log("No such document");
//     }
//   } catch (error) {
//     console.log(error);
//   }
// };
//
// export const getPostByUserId = (id: string) => {
//   const q = query(collection(db, COLLECTION_NAME), where("userId", "==", id));
//   return getDocs(q);
// };
//
// export const getPost = (id: string) => {
//   const docRef = doc(db, COLLECTION_NAME, id);
//   return getDoc(docRef);
// };
//
// export const deletePost = (id: string) => {
//   return deleteDoc(doc(db, COLLECTION_NAME, id));
// };
//
// export const updateLikesOnPost = (
//   id: string,
//   userlikes: string[],
//   likes: number
// ) => {
//   const docRef = doc(db, COLLECTION_NAME, id);
//   return updateDoc(docRef, {
//     likes: likes,
//     userlikes: userlikes,
//   });
// };
//
// export const updateUserInfoOnPosts = async (profileInfo: ProfileInfo) => {
//   const q = query(
//     collection(db, COLLECTION_NAME),
//     where("userId", "==", profileInfo.user?.uid)
//   );
//   const querySnapshot = await getDocs(q);
//   if (querySnapshot.size > 0) {
//     querySnapshot.forEach((document) => {
//       const docRef = doc(db, COLLECTION_NAME, document.id);
//       updateDoc(docRef, {
//         username: profileInfo.displayName,
//         photoURL: profileInfo.photoURL,
//       });
//     });
//   } else {
//     console.log("The user doesn;t have anu post");
//   }
// };
