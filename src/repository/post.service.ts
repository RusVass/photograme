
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


