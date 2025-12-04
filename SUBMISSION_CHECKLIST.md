# Submission Checklist

Use this checklist before submitting your TinyLink project.

## Code & Repository

- [ ] All code is committed to GitHub
- [ ] Repository is public
- [ ] `.env.local` is NOT committed (check .gitignore)
- [ ] `.env.example` is included
- [ ] README.md is complete and accurate
- [ ] No sensitive data in code or commits

## Deployment

- [ ] Application is deployed to Vercel/Render
- [ ] Public URL is accessible
- [ ] Environment variables are set correctly
- [ ] Database is connected and working
- [ ] HTTPS is working (automatic with Vercel)

## Functionality Testing

### API Endpoints
- [ ] `GET /healthz` returns 200 with `{"ok": true, "version": "1.0"}`
- [ ] `POST /api/links` creates a link successfully
- [ ] `POST /api/links` with duplicate code returns 409
- [ ] `POST /api/links` with invalid URL returns 400
- [ ] `GET /api/links` returns array of all links
- [ ] `GET /api/links/:code` returns single link stats
- [ ] `DELETE /api/links/:code` deletes the link
- [ ] `GET /:code` redirects with 302 status
- [ ] `GET /:code` for deleted link returns 404

### Click Tracking
- [ ] Visiting `/:code` increments `total_clicks`
- [ ] Visiting `/:code` updates `last_clicked_at`
- [ ] Stats page shows updated click count

### Dashboard (/)
- [ ] Page loads without errors
- [ ] Shows all links in a table
- [ ] "Add New Link" button works
- [ ] Form validates URL input
- [ ] Form shows error for invalid URL
- [ ] Form shows error for duplicate code (409)
- [ ] Custom code input works (6-8 characters)
- [ ] Auto-generated code works when code is empty
- [ ] Search/filter works for code
- [ ] Search/filter works for URL
- [ ] Copy button copies short URL
- [ ] Delete button shows confirmation
- [ ] Delete button removes link
- [ ] Stats link navigates correctly
- [ ] Empty state shows when no links
- [ ] Loading state shows while fetching

### Stats Page (/code/:code)
- [ ] Page loads link details
- [ ] Shows all link information correctly
- [ ] Shows click statistics
- [ ] Delete button works
- [ ] Back to Dashboard link works
- [ ] Shows 404 for non-existent code

### Responsive Design
- [ ] Dashboard works on mobile (< 640px)
- [ ] Stats page works on mobile
- [ ] Forms are usable on mobile
- [ ] Tables scroll horizontally on mobile
- [ ] Buttons are touch-friendly

### Code Quality
- [ ] No TypeScript errors (`npm run build`)
- [ ] No ESLint errors (`npm run lint`)
- [ ] Code is well-organized
- [ ] Functions are reasonably sized
- [ ] Comments where necessary

## Documentation

- [ ] README.md explains the project
- [ ] README.md has setup instructions
- [ ] README.md lists all features
- [ ] DEPLOYMENT.md has deployment steps
- [ ] .env.example lists all required variables
- [ ] Code has inline comments for complex logic

## Video Walkthrough

- [ ] Video is recorded and uploaded
- [ ] Video shows live demo of all features
- [ ] Video includes code walkthrough
- [ ] Video explains technical decisions
- [ ] Video is under 10 minutes
- [ ] Video link is accessible (YouTube, Loom, etc.)
- [ ] Audio is clear and understandable

## Submission Package

Prepare these links for submission:

1. **Public URL**: `https://your-app.vercel.app`
   - [ ] URL is accessible
   - [ ] Application works correctly

2. **GitHub URL**: `https://github.com/yourusername/tinylink`
   - [ ] Repository is public
   - [ ] Code is up to date
   - [ ] README is visible

3. **Video URL**: `https://www.loom.com/share/...` or YouTube link
   - [ ] Video is public/unlisted
   - [ ] Video plays correctly

4. **ChatGPT/LLM Transcript**: Link to conversation
   - [ ] Transcript is accessible
   - [ ] Shows your interaction with AI

## Final Checks

- [ ] Test all features one more time on deployed URL
- [ ] Check that all links in README work
- [ ] Verify video is watchable
- [ ] Double-check all submission URLs are correct
- [ ] Make sure repository is public
- [ ] Confirm database is not sleeping (Neon free tier)

## Submission Template

Copy this template for your submission:

```
TinyLink URL Shortener Submission

1. Public URL: https://your-app.vercel.app
2. GitHub Repository: https://github.com/yourusername/tinylink
3. Video Walkthrough: https://www.loom.com/share/your-video-id
4. AI Transcript: https://chat.openai.com/share/your-chat-id

Features Implemented:
✅ Create short links with custom/auto-generated codes
✅ URL validation
✅ Duplicate code detection (409 error)
✅ 302 redirects with click tracking
✅ Delete links (404 after deletion)
✅ Dashboard with search/filter
✅ Stats page for individual links
✅ Responsive design
✅ Health check endpoint
✅ All API endpoints as specified

Tech Stack:
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- PostgreSQL (Neon)
- Deployed on Vercel

Notes:
[Add any additional notes or known issues here]
```

## Common Issues to Check

1. **Database Connection**
   - Verify DATABASE_URL is set in Vercel
   - Check Neon database is active
   - Test connection with a simple query

2. **Environment Variables**
   - NEXT_PUBLIC_BASE_URL should be your production URL
   - No trailing slash in URLs
   - Variables are set in Vercel dashboard

3. **Build Errors**
   - Run `npm run build` locally first
   - Check for TypeScript errors
   - Verify all imports are correct

4. **Redirect Issues**
   - Ensure /:code route is not conflicting
   - Check database has the link
   - Verify code matches exactly (case-sensitive)

5. **Mobile Issues**
   - Test on actual mobile device
   - Check touch targets are large enough
   - Verify forms work on mobile keyboards

## Good Luck! 🚀

Remember: Even if you can't complete everything, submit what you have. Partial credit is better than no credit!
