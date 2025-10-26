# Admin Dashboard Setup Guide

## Overview

Your Mexaclean website now has a complete admin dashboard system with:

- **Admin Login** - Simple password-based authentication
- **Contact Management** - View all contact form submissions with notes
- **Services Management** - Add/edit/delete service items
- **Dashboard** - Quick stats overview

## Setup Instructions

### 1. Create a Supabase Account (FREE)

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" and sign up (it's free!)
3. Create a new project:
   - Choose a **Project Name** (e.g., "mexaclean")
   - Set a **Database Password** (save this somewhere safe)
   - Choose a **Region** (pick one close to you)
   - Click "Create new project"
4. Wait 2-3 minutes for your project to be created

### 2. Get Your Supabase Credentials

Once your project is ready:

1. In the Supabase dashboard, click on the **Settings** icon (gear) in the left sidebar
2. Click on **API** in the settings menu
3. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public** key (a long string of characters)

### 3. Set Up Your Database

1. In Supabase dashboard, click on the **SQL Editor** in the left sidebar
2. Click **"+ New query"**
3. Open the file `supabase-schema.sql` in your project folder
4. Copy ALL the SQL code from that file
5. Paste it into the Supabase SQL Editor
6. Click **"Run"** (or press Ctrl/Cmd + Enter)
7. You should see "Success. No rows returned" - this means it worked!

### 4. Configure Your Environment Variables

1. Open the `.env` file in your project root
2. Replace the empty values with your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_ADMIN_PASSWORD=admin123
```

3. **Change the admin password** from `admin123` to something secure!

### 5. Restart Your Development Server

If your server is running, stop it (Ctrl+C) and restart:

```bash
npm run dev
```

## Using the Admin Dashboard

### Access the Admin Area

1. Navigate to: `http://localhost:5173/admin-login`
2. Enter your admin password (default: `admin123`)
3. You'll be redirected to the dashboard

**Important**: This URL is not linked anywhere on your public site - only accessible via direct link!

### Admin Features

#### Dashboard (`/admin/dashboard`)

- View total contacts
- See new vs contacted submissions
- Quick overview of recent contacts

#### Contacts (`/admin/contacts`)

- View all contact form submissions
- Filter by status (New, Contacted, Completed)
- Add notes to each contact
- Update contact status
- See full contact details including:
  - Name, email, phone
  - Service area
  - Requested services
  - Message
  - Submission date

#### Services (`/admin/services`)

- View all service categories
- Add new service items to existing categories
- Edit service item descriptions
- Delete service items
- Changes update live on your website!

### Important Notes

1. **Contact Form Integration**: When visitors submit the contact form:

   - Data is saved to Supabase (so you can manage it in admin)
   - EmailJS still sends the email (if configured)

2. **Services Management**: Changes you make in the admin panel will appear immediately on your website once you update the service pages to load from Supabase.

3. **Security**:
   - Keep your `.env` file private (it's in `.gitignore`)
   - Change the default admin password
   - Never share your Supabase credentials

## Troubleshooting

### "Supabase credentials not found" warning

- Check that your `.env` file has the correct values
- Restart your dev server after changing `.env`

### Can't login to admin

- Check that `VITE_ADMIN_PASSWORD` matches what you're typing
- Environment variables must start with `VITE_` for Vite to expose them

### Contact form not saving to database

- Verify you ran the `supabase-schema.sql` in Supabase
- Check browser console for errors
- Verify Supabase credentials are correct

### Services not appearing

- Make sure you ran the SQL schema (it includes default services)
- Check browser console for errors

## Next Steps

### Optional Enhancements

1. **Update Service Pages**: Modify your service pages to load data from Supabase instead of hardcoded data
2. **Email Notifications**: Set up EmailJS properly so you get emails when contacts are submitted
3. **Export Contacts**: Add a feature to export contacts to CSV
4. **User Roles**: Add multiple admin users with different permissions (requires more setup)

## Free Tier Limits

Supabase free tier includes:

- 500 MB database space
- 1 GB file storage
- 2 GB bandwidth/month
- Unlimited API requests

This is more than enough for a small business website!

## Support

If you need help:

1. Check the Supabase docs: https://supabase.com/docs
2. Check your browser console for errors
3. Verify all environment variables are set correctly
