import React from 'react';
import {useState,useEffect,useRef} from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Card from './components/Card.jsx';
import Button from './components/Button.jsx';
import Form from './components/Form.jsx';
import posts from './data/posts.json';
export default function App(){
 const [query,setQuery]=useState(''),[category,setCategory]=useState('All'),[selected,setSelected]=useState(null),[count,setCount]=useState(0),[notes,setNotes]=useState([]);
 const dialog=useRef(null);
 useEffect(()=>{if(selected&&!dialog.current.open)dialog.current.showModal();},[selected]);
 const categories=['All',...new Set(posts.map(p=>p.category))];
 const visible=posts.filter(p=>(category==='All'||p.category===category)&&`${p.title} ${p.excerpt} ${p.category} ${p.content}`.toLowerCase().includes(query.trim().toLowerCase()));
 return <div id="top"><Header title="fieldnotes" subtitle="THE LEARNING JOURNAL"/><main><section className="hero wrap"><p className="eyebrow">THE FRONTEND EDITION / WEEK 01</p><h1>Small discoveries.<br/><em>Better interfaces.</em></h1><div className="hero-bottom"><p>Notes on the building blocks of the web.<br/>A little HTML, a little CSS, and a lot of curiosity.</p><span className="stamp">LEARN.<br/>BUILD.<br/>REPEAT. →</span></div></section><section className="wrap journal" id="journal"><div className="section-heading"><h2>The journal <sup>06</sup></h2><label className="search"><span>Search notes</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try ‘React’ or ‘layout’" /></label></div><div className="filters" aria-label="Filter posts by category">{categories.map(c=><Button key={c} variant={category===c?'active':'chip'} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</Button>)}<span className="result-count" role="status">{visible.length} {visible.length===1?'story':'stories'}</span></div><div className="grid">{visible.map(p=><Card key={p.id} post={p} onRead={setSelected}/>)}</div>{visible.length===0&&<div className="empty"><h3>No notes found.</h3><p>Try another search or reset your filters.</p><Button onClick={()=>{setQuery('');setCategory('All');}}>Reset filters</Button></div>}</section><section id="playground" className="playground wrap"><div><p className="eyebrow">ASSIGNMENT 02</p><h2>A component<br/>playground.</h2><p>Five reusable pieces power this page: Header, Footer, Card, Button, and Form. Props shape the content; state makes it respond.</p><Button onClick={()=>setCount(c=>c+1)}>You clicked {count} {count===1?'time':'times'} +</Button><p role="status">{notes.length} demo messages saved this session.</p></div><Form onSubmit={note=>setNotes(n=>[...n,note])}/></section></main><Footer name="Fieldnotes"/><dialog ref={dialog} className="modal" aria-labelledby="story-title" onClose={()=>setSelected(null)} onCancel={()=>setSelected(null)}>{selected&&<><Button autoFocus onClick={()=>dialog.current.close()}>Close story ×</Button><p className="eyebrow">{selected.category} · {selected.readTime} min read</p><h2 id="story-title">{selected.title}</h2><p>{selected.content}</p></>}</dialog></div>;
}
