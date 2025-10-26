# Quick Start Checklist

## ✅ Setup Steps

### 1. Supabase Account

- [ ] Create account at https://supabase.com
- [ ] Create new project
- [ ] Copy Project URL and anon key

### 2. Database Setup

- [ ] Go to SQL Editor in Supabase
- [ ] Run the SQL from `supabase-schema.sql`
- [ ] Verify tables were created (check Table Editor)

### 3. Environment Variables

- [ ] Open `.env` file
- [ ] Add your VITE_SUPABASE_URL
- [ ] Add your VITE_SUPABASE_ANON_KEY
- [ ] Change VITE_ADMIN_PASSWORD to something secure

### 4. Test It Out

- [ ] Run `npm run dev`
- [ ] Visit http://localhost:5173/admin-login
- [ ] Login with your password
- [ ] Check if dashboard loads

### 5. Test Contact Form

- [ ] Go to your Contact page
- [ ] Submit a test contact
- [ ] Go to admin → Contacts
- [ ] Verify the contact appears

## 🔐 Default Admin Credentials

**URL**: `http://localhost:5173/admin-login`
**Password**: `admin123` (CHANGE THIS in your .env file!)

## 📝 What You Get

✅ Admin login page (accessible only via direct link)
✅ Dashboard with stats
✅ Contact management (view, filter, add notes, change status)
✅ Services management (add/edit/delete service items)
✅ Contact form saves to database automatically

## 🚀 Production Deployment

Before deploying to production:

1. **Change admin password** in `.env`
2. **Add .env to .gitignore** (already done)
3. **Set environment variables** in your hosting provider:
   - Vercel: Settings → Environment Variables
   - Netlify: Site settings → Environment Variables
   - Add all three VITE\_ variables

## 💡 Tips

- Admin URL is NOT linked on your site - bookmark it or save it
- Contact submissions are saved even if EmailJS fails
- You can manage services from admin panel
- Status options: "new", "contacted", "completed"

## 🆘 Need Help?

Read the full guide in `ADMIN_SETUP.md`
