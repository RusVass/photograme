
// types/firestore.ts
import { OutputFileEntry } from "@uploadcare/blocks";
import { User } from "firebase/auth";

// --- Авторизація ---
export interface UserLogIn {
  email: string;
  password: string;
}

export interface UserSignIn {
  email: string;
  password: string;
  confirmPassword: string;
}

// --- Файли ---
export interface FileEntry {
  files: OutputFileEntry[];
}

export interface PhotoMeta {
  cdnUrl: string;
  uuid: string;
}

// --- Пост ---
export interface Post {
  caption: string;
  photos: PhotoMeta[];
  likes: number;
  userlikes: string[];
  userId?: string | number;
  username?: string;
  photoURL?: string;
  date: Date;
}

// Тип для оновлення поста у Firestore (тільки поля string або number)
export interface PostUpdate {
  username?: string;
  photoURL?: string;
  caption?: string;
  likes?: number;
  userlikes?: string[];
}

// Тип відповіді документу Firestore
export interface DocumentResponse extends Post {
  id: string;
}

// --- Профіль користувача ---
export interface ProfileInfo {
  user?: User;
  displayName?: string;
  photoURL?: string;
}

// Тип для оновлення профілю у постах
export interface ProfileUpdate {
  username?: string;
  photoURL?: string;
}

// Користувацький профіль
export interface UserProfile {
  userId?: string;
  displayName?: string;
  photoURL?: string;
  userBio?: string;
}

// Відповідь із сервера для списку користувачів
export interface ProfileResponse {
  id?: string;
  userId?: string;
  displayName?: string;
  photoURL?: string;
  userBio?: string;
}



// import { OutputFileEntry } from "@uploadcare/blocks";
// import { User } from "firebase/auth";
//
// export interface UserLogIn {
//   email: string;
//   password: string;
// }
// export interface UserSignIn {
//   email: string;
//   password: string;
//   confirmPassword: string;
// }
//
// export interface FileEntry {
//   files: OutputFileEntry[];
// }
//
// export interface Post {
//   caption: string;
//   photos: PhotoMeta[];
//   likes: number;
//   userlikes: string[];
//   userId?: string;
//   username?: string;
//   photoURL?: string;
//   date: Date;
// }
//
// export interface PhotoMeta {
//   cdnUrl: string;
//   uuid: string;
// }
//
// export interface DocumentResponse {
//   id: string;
//   caption?: string;
//   photos: PhotoMeta[];
//   likes?: number;
//   userlikes: string[];
//   username?: string;
//   photoURL?: string;
//   userId?: string;
//   date?: Date;
// }
//
// export interface ProfileInfo {
//   user?: User;
//   displayName?: string;
//   photoURL?: string;
// }
//
// export interface UserProfile {
//   userId?: string;
//   displayName?: string;
//   photoURL?: string;
//   userBio?: string;
// }
//
// export interface ProfileResponse {
//   id?: string;
//   userId?: string;
//   displayName?: string;
//   photoURL?: string;
//   userBio?: string;
// }
