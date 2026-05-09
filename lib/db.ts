import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  getDocs,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import { User, Resume, CoverLetter, BlogPost } from "@/types";

// User operations
export async function createUser(userId: string, userData: Partial<User>) {
  try {
    await setDoc(doc(db, "users", userId), {
      ...userData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
}

export async function getUser(userId: string) {
  try {
    const docSnap = await getDoc(doc(db, "users", userId));
    return docSnap.exists() ? docSnap.data() : null;
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
}

export async function updateUser(userId: string, data: Partial<User>) {
  try {
    await updateDoc(doc(db, "users", userId), {
      ...data,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
}

// Resume operations
export async function createResume(userId: string, resumeData: Partial<Resume>) {
  try {
    const resumeRef = doc(collection(db, "resumes"));
    await setDoc(resumeRef, {
      ...resumeData,
      userId,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return resumeRef.id;
  } catch (error) {
    console.error("Error creating resume:", error);
    throw error;
  }
}

export async function getUserResumes(userId: string) {
  try {
    const q = query(collection(db, "resumes"), where("userId", "==", userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error fetching resumes:", error);
    throw error;
  }
}

export async function getResume(resumeId: string) {
  try {
    const docSnap = await getDoc(doc(db, "resumes", resumeId));
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Error fetching resume:", error);
    throw error;
  }
}

export async function updateResume(resumeId: string, data: Partial<Resume>) {
  try {
    await updateDoc(doc(db, "resumes", resumeId), {
      ...data,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error("Error updating resume:", error);
    throw error;
  }
}

export async function deleteResume(resumeId: string) {
  try {
    await deleteDoc(doc(db, "resumes", resumeId));
  } catch (error) {
    console.error("Error deleting resume:", error);
    throw error;
  }
}

// Blog operations
export async function getBlogPosts(limit: number = 20) {
  try {
    const q = query(collection(db, "blog_posts"));
    const snapshot = await getDocs(q);
    return snapshot.docs
      .map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      .slice(0, limit);
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    throw error;
  }
}

export async function getBlogPost(slug: string) {
  try {
    const q = query(collection(db, "blog_posts"), where("slug", "==", slug));
    const snapshot = await getDocs(q);
    return snapshot.docs.length > 0 ? snapshot.docs[0].data() : null;
  } catch (error) {
    console.error("Error fetching blog post:", error);
    throw error;
  }
}
