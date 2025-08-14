import React from 'react'

export default function NavBar({ user, onSignIn, onSignOut }) {
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">Social<span className="text-primary">Lite</span></a>
        <div className="d-flex align-items-center gap-3 ms-auto">
          {user ? (
            <>
              <img src={user.photoURL || 'https://avatars.githubusercontent.com/u/9919?s=200&v=4'} alt="avatar" width="36" height="36" className="rounded-circle object-fit-cover"/>
              <span className="fw-semibold">{user.displayName || 'User'}</span>
              <button className="btn btn-outline-secondary btn-sm" onClick={onSignOut}>Sign out</button>
            </>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={onSignIn}>Sign in</button>
          )}
        </div>
      </div>
    </nav>
  )
}
