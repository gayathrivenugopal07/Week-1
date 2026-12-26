import React from 'react';
export default function Header({title,subtitle}) { return <header className="header wrap"><a className="brand" href="/">{title}<span> / {subtitle}</span></a><nav aria-label="Main navigation"><a href="/#journal">Journal</a><a href="/#playground">Components</a><a href="/portfolio/">Portfolio →</a></nav></header>; }
