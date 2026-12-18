ALFARAZSOCIALMEDIA — STARTER WEBSITE

FILES
- index.html: public responsive website
- styles.css: design and mobile responsive styles
- app.js: language switcher, local image gallery and contact mailto
- admin.html: local prototype dashboard

QUICK PREVIEW
1. Extract the ZIP.
2. Open index.html in a browser.
3. For best results, upload the whole folder to a static host.

BEFORE GOING LIVE
1. Replace YOUR_EMAIL@example.com in app.js with your real public contact email.
2. Replace the # social links in index.html with your real Instagram/Facebook/YouTube URLs.
3. Add your real profile photo, bio, project links and blog content.
4. The image gallery and demo admin use browser localStorage only. Data is not shared across devices and may be cleared by the browser.
5. The admin page is a prototype, not secure. Do not use it for real public administration.
6. The contact form opens the visitor's email app; it does not store messages on a server.

RECOMMENDED FREE LAUNCH
- GitHub: create a repository and upload these files.
- Cloudflare Pages or Netlify: connect the repository and deploy.
- Add a custom .com domain through a registrar if the domain is available.
- Enable HTTPS in your hosting dashboard.

PRODUCTION UPGRADE
For real multi-user image sharing, secure admin login, posts visible to all visitors, and stored contact messages, connect Supabase:
- Create Supabase project.
- Create tables: profiles, posts, gallery_images, contact_messages.
- Enable Row Level Security (RLS).
- Use Supabase Auth for admin login.
- Store images in Supabase Storage.
- Never put a service_role key in browser code. Use only publishable/anon key with correct RLS policies.

BUDGET NOTE
Hosting can start free. Domain and optional email costs vary by provider and availability. Keep the remaining budget for a domain and future backend setup.
