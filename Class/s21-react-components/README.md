# S21 - React Components

## 🎯 Lab Overview & Objectives
This lab introduces reusable React components inside a Next.js App Router project. **SustainHub** displays campus climate initiatives and lets visitors vote for projects and bookmark their favourites.

By the end of this lab, you will be able to:
1. **Build reusable components:** Extract repeated UI (such as project cards) into isolated, prop-driven components.
2. **Share state with Context:** Use `createContext` and a custom hook to expose votes and bookmarks to every page.
3. **Create dynamic routes:** Render a detail page for each project with `app/initiative/[id]/page.tsx`.
4. **Navigate client-side:** Use Next.js `Link` to move between pages without a full reload.

---

## 📂 Project Directory Structure

```text
s21-react-components/
├── package.json
├── next.config.ts
├── app/
│   ├── layout.tsx              # Root layout, providers and global chrome
│   ├── page.tsx                # Project list page
│   ├── globals.css             # Tailwind import and base styles
│   ├── bookmarks/page.tsx      # Saved projects page
│   └── initiative/[id]/page.tsx # Dynamic project detail route
├── components/
│   ├── SiteLayout.tsx          # Navbar, main area and footer
│   ├── ProjectList.tsx         # Grid of all initiatives
│   ├── ProjectDetails.tsx      # Single initiative view
│   ├── InitiativeCard.tsx      # Reusable card with vote/bookmark actions
│   ├── Bookmarks.tsx           # List of bookmarked initiatives
│   └── InitiativesContext.tsx  # Shared votes & bookmarks state
└── data/
    └── initiatives.tsx         # Sample climate projects
```

---

## 🚀 Run the Project

```bash
npm install
npm run dev
```

Open the local address that Next.js prints in the terminal.

---

## 🔗 Routes

| Route | Description |
| :--- | :--- |
| `/` | Lists every climate initiative. |
| `/initiative/[id]` | Shows the details of one project, e.g. `/initiative/101`. |
| `/bookmarks` | Shows only the projects the user has saved. |

Next.js uses `Link` to change pages without reloading the site.
