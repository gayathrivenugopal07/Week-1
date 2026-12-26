import React from 'react';
import Button from './Button.jsx';
export default function Card({post,onRead}) {return <article className="card"><div className={`cover tone-${post.tone}`} aria-hidden="true"><span>{post.symbol}</span><small>FIELDNOTES / {String(post.id).padStart(2,'0')}</small></div><div className="card-body"><p className="eyebrow">{post.category} <span>· {post.readTime} min read</span></p><h3>{post.title}</h3><p>{post.excerpt}</p><div className="card-bottom"><span>{post.date}</span><Button variant="text" onClick={()=>onRead(post)}>Read story →</Button></div></div></article>;}
