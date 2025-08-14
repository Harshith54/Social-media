import React, { useState } from 'react'

export default function PostComposer({ onSubmit }) {
  const [text, setText] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(text, imageUrl)
    setText('')
    setImageUrl('')
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <textarea className="form-control" placeholder="What's on your mind?" rows="3" value={text} onChange={e => setText(e.target.value)} required />
          </div>
          <div className="mb-3">
            <input className="form-control" type="url" placeholder="Optional image URL" value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
          </div>
          <div className="d-flex justify-content-end">
            <button type="submit" className="btn btn-primary">Post</button>
          </div>
        </form>
      </div>
    </div>
  )
}
