# Week 1 Assignment Report

## Student: Gayathri V

B.E. Computer Science and Engineering (Cybersecurity), currently pursuing, 2025-2029.

## Module: Frontend Fundamentals (HTML, CSS, React Basics)

## Objective

Create a responsive HTML/CSS portfolio, implement five reusable React components, and build a React blog UI with JSON data, search and category filters.

## Assignment 1: Personal Portfolio Website

The portfolio uses semantic header, nav, main, section, article and footer elements. It contains About, Education, Projects and Contact sections. CSS Flexbox aligns navigation and skill tags; CSS Grid arranges the education and project content. A media query switches the layout to a single column on small screens. Visible focus outlines and descriptive links support keyboard navigation. The portfolio does not require React or JavaScript.

The portfolio introduces Gayathri V, a B.E. Computer Science and Engineering (Cybersecurity) student pursuing the degree during 2025-2029. The short bio connects ongoing frontend learning with the MERN internship. Institution and public contact links have not been supplied.

## Assignment 2: React Components Practice

Header accepts title and subtitle props. Footer accepts a name prop. Card receives a post object and an onRead callback. Button supports children, a visual variant and standard button attributes. Form accepts a title and onSubmit callback and uses local state to show a success message.

The application demonstrates props through differently populated cards and button variants. It demonstrates state through a click counter, search field, category selection, selected article, saved-message count and form confirmation. Event handlers connect clicks and changes to state updates. Form validation uses required fields and the email input type. Form data remains in browser memory and is not sent to a server.

## Mini Project: React Blog UI

Fieldnotes is a responsive React blog with six original sample posts loaded from a JSON file. Each record includes an ID, category, title, excerpt, full content, visual theme and reading time. The app maps records to Card components using stable IDs as keys.

Search normalizes the entered text using trim and toLowerCase, then checks title, excerpt, category and content. Category selection and search conditions are combined with logical AND. All categories are derived from the JSON data. A result counter reports the number of visible posts. If no records match, an empty state provides a reset action. Each card can open its full article in a native dialog with keyboard dismissal and focus handling.

## Technology and File Structure

HTML5 and CSS3 power the standalone portfolio. React and JavaScript ES6+ power the blog and component examples. Vite provides the development server and production build. Portfolio files live in public/portfolio; reusable components live in src/components; blog data lives in src/data/posts.json.

## Verification Guide

Open the blog and portfolio at desktop and mobile widths. Search for React, switch to CSS while the search remains active, and verify that both conditions apply. Search for a nonexistent phrase to check the empty state, then reset filters. Open and close an article using the keyboard. Increment the practice counter. Submit the demo form with invalid and valid email values. Confirm that only a valid submission increases the saved-message count. Run npm run build to verify production compilation.

## Learning Outcomes

This implementation illustrates semantic document structure, responsive layouts, component reuse, props, state, event handling and data-driven rendering. It also demonstrates how derived data can keep filtering logic simple without maintaining a second copy of the post list.

## Scope and Limitations

This is a frontend project. It has no backend, authentication, database, email service or permanent message storage. Article content is local sample data. The student should review the implementation and follow the internship's assistance and attribution policy before submission.
