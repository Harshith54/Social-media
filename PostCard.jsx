import React from 'react'
import dayjs from '../dayjs-lite.js'

export default function PostCard({ post, onLike }) {
  const created = post.createdAt?.seconds ? dayjs(post.createdAt.seconds * 1000) : null

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex align-items-center mb-2">
          <img src={post.photoURL || 'https://avatars.githubusercontent.com/u/9919?s=200&v=4'} alt="avatar" width="40" height="40" className="rounded-circle me-2 object-fit-cover"/>
          <div>
            <div className="fw-semibold">{post.displayName || 'User'}</div>
            <div className="text-muted small">{created ? created.fromNow() : 'just now'}</div>
          </div>
        </div>
        <p className="mb-2">{post.text}</p>
        {post.imageUrl ? (
          <img src={post.imageUrl} alt="" className="img-fluid rounded mb-2" onError={(e)=>{e.currentTarget.style.display='none'}}/>
        ) : null}
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-sm btn-outline-primary" onClick={onLike}>👍 Like ({post.likes || 0})</button>
        </div>
      </div>
    </div>
  )
}
