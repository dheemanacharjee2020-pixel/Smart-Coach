# Smart Coach - Git Commands

## Push to GitHub

Follow these steps to upload your project to a new GitHub repository:

### 1. Create New Repository on GitHub
- Go to https://github.com/new
- Repository name: `smart-coach-interview-app` (or your choice)
- Description: "AI-powered interview practice app with resume analysis and company-specific questions"
- **Important**: Do NOT initialize with README, .gitignore, or license (we already have these)
- Click "Create repository"

### 2. Run These Commands

```bash
# Navigate to project directory
cd "c:\Smart Coach"

# Initialize git repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "feat: Smart Coach Interview App with Phase 1-3 features

- Phase 1: Core interview practice with AI feedback
- Phase 2: STAR helper, analytics, question categories
- Phase 3: Resume upload, company-specific questions, video recording"

# Add your GitHub repository as remote
# Replace YOUR_USERNAME and REPO_NAME with your actual values
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename branch to main and push
git branch -M main
git push -u origin main
```

### 3. Example with Real Repository

If your GitHub username is `johndoe` and repository is `smart-coach`:

```bash
git remote add origin https://github.com/johndoe/smart-coach.git
git branch -M main
git push -u origin main
```

## What Gets Uploaded

✅ **Included:**
- All source code (`src/` folder)
- Components, pages, data files
- Configuration files
- `.env.example` (template)
- `README.md`
- `.gitignore`

❌ **Excluded (by .gitignore):**
- `node_modules/` (dependencies - 200MB+)
- `dist/` (build output)
- `.env` (your actual API keys - STAYS PRIVATE!)
- Log files
- Editor settings

## After Pushing to GitHub

### Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add Environment Variables (optional):
   - `VITE_ANTHROPIC_API_KEY`
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click "Deploy"

Your app will be live at: `https://your-project.vercel.app`

## Future Updates

After making changes, push updates with:

```bash
git add .
git commit -m "description of changes"
git push
```

Vercel will automatically redeploy on each push!

## Troubleshooting

### If you get "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### If you need to check your remote
```bash
git remote -v
```

### If you want to see what will be committed
```bash
git status
```
