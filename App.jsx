import React, { useEffect, useState } from 'react'
import { auth, db, signInWithGoogle, logOut, subscribeToAuth, ts } from './firebase'
import { collection, addDoc, onSnapshot, orderBy, query, serverTimestamp, updateDoc, doc, increment } from 'firebase/firestore'
import NavBar from './components/NavBar'
import PostComposer from './components/PostComposer'
import PostCard from './components/PostCard'

export default function App() {
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const unsub = subscribeToAuth(setUser)
    return () => unsub()
  }, [])

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      setPosts(data)
    })
    return () => unsub()
  }, [])

  const handleCreatePost = async (text, imageUrl) => {
    if (!user || !text.trim()) return
    await addDoc(collection(db, 'posts'), {
      text: text.trim(),
      imageUrl: imageUrl || '',
      uid: user.uid,
      displayName: user.displayName || 'User',
      photoURL: user.photoURL || '',
      likes: 0,
      createdAt: serverTimestamp()
    })
  }

  const handleLike = async (postId) => {
    const ref = doc(db, 'posts', postId)
    await updateDoc(ref, { likes: increment(1) })
  }

  return (
    <div>
      <NavBar user={user} onSignIn={signInWithGoogle} onSignOut={logOut} />
      <div className="container py-4">
        {user ? (
          <>
            <PostComposer onSubmit={handleCreatePost} />
            <div className="mt-4 d-flex flex-column gap-3">
              {posts.length === 0 && (
                <div className="text-center text-muted">No posts yet. Be the first to share something!</div>
              )}
              {posts.map(p => (
                <PostCard key={p.id} post={p} onLike={() => handleLike(p.id)} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-5">
            <h3 className="mb-3">Welcome to the Social App</h3>
            <p className="text-muted">Sign in with Google to start posting and liking in real-time.</p>
            <button className="btn btn-primary btn-lg" onClick={signInWithGoogle}>Sign in with Google</button>
          </div>
        )}
      </div>
    </div>
  )
}
