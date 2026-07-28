# WEB102 — Unit 8 Final Project: HobbyHub

## Cyber Intelligence Hub

Submitted by: Olabode Jimoh

## Project Description

Cyber Intelligence Hub is a responsive React and Supabase cybersecurity community forum. The completed application will support post creation, a searchable and sortable home feed, dynamic post pages, comments, upvotes, and post editing and deletion. All example content will remain fictional, educational, and focused on responsible defense.

> Foundation status: The interface and routes are scaffolded, but live Supabase CRUD is intentionally paused until the database schema and `.env.local` are configured.

## Time Spent

Time spent: **TODO** hours

## Required Features

- [ ] Web app includes a create form that allows the user to create posts
- [ ] Form requires users to add a post title
- [ ] Form allows optional textual content
- [ ] Form allows an external image URL
- [ ] Web app includes a home feed displaying previously created posts
- [ ] Feed shows only creation time, title, and upvote count
- [ ] Clicking a post navigates to its individual post page
- [ ] Users can sort posts by creation time
- [ ] Users can sort posts by upvote count
- [ ] Users can search posts by title
- [ ] Separate post page shows content, image, and comments
- [ ] Users can leave comments underneath posts
- [ ] Each post has an upvote button
- [ ] Each upvote click increases count by one
- [ ] Posts can be edited
- [ ] Posts can be deleted from their post page

## Stretch Features

- [ ] Pseudo-authentication
- [ ] Reposts by post ID
- [ ] Interface customization
- [ ] Video sharing
- [ ] Post flags
- [ ] Filtering by flags
- [ ] Local image upload
- [ ] Loading animation

## Screenshots

### Home Feed

![Home Feed](screenshots/home-feed.png)

### Create New Post

![Create Post](screenshots/create-post.png)

### Individual Post

![Post Detail](screenshots/post-detail.png)

### Update Post

![Edit Post](screenshots/edit-post.png)

## Video Walkthrough

Watch the complete Cyber Intelligence Hub walkthrough here:

https://www.loom.com/share/2005124e8d1e452b90776665ae71b4c6

## Notes

Planned implementation challenges include:

- Defining the Supabase relationship between posts and comments
- Updating and persisting post upvotes
- Loading comments for the correct post
- Combining title search with feed sorting
- Keeping full post content and images off the home feed

The policies in `supabase/schema.sql` allow anonymous public access for this unauthenticated classroom demonstration. They are intentionally permissive and are **not suitable for production**.

## Local Setup

1. Install dependencies with `npm install`.
2. Run `supabase/schema.sql` in the intended Supabase project's SQL Editor.
3. Create a root-level `.env.local` file:

   ```env
   VITE_SUPABASE_URL=YOUR_PROJECT_URL
   VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_KEY
   ```

4. Use only a publishable/anon key. Never use a service-role or secret key in the browser app.
5. Start the app with `npm run dev`.

## License

Copyright 2026 Olabode Jimoh.

This project was created for the CodePath WEB102 course. Unless otherwise noted, project code may be used for educational purposes with attribution.
