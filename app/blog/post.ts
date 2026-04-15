export interface BlogPost {
  id: number
  title: string
  description: string
  image: string
  url: string
  date: string
  slug: string
  content?: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "5 Popular Black Websites",
    description: "List of 5 popular black websites with excellent dark mode implementations",
    image: "/assets/spotify.png",
    url: "/blog/popular-black-websites",
    date: "July 17, 2025",
    slug: "popular-black-websites",
    content: `## 5 Popular Black Websites
### 1. Spotify
The top music streaming platform features a clean, modern dark interface that enhances your listening experience. <br/><br/>
### 2. Codepen
A go-to for frontend developers, Codepen's dark mode provides a familiar, comfortable space to work on creative coding projects. <br/><br/>
### 3. Codesandbox
Ideal for long development sessions, this web-based IDE features a clean dark mode that ensures developers can code without strain or distractions. <br/><br/>
### 4. Framer
Ideal for long development sessions, this web-based IDE features a clean dark mode that ensures developers can code without strain or distractions. <br/><br/>
### 5. Replit
A collaborative, in-browser IDE that offers a fantastic dark theme for coding directly in the cloud.`
  },
  {
    id: 2,
    title: "How to Implement Dark Mode in Your Website in Next.js ?",
    description: "Coming soon",
    image: "/assets/blog/blog1.png",
    url: "",
    date: "Coming Soon",
    slug: ""
  },
  {
    id: 3,
    title: "Dark Mode vs Light Mode: Which Is Better for UI Design ?",
    description: "Coming soon",
    image: "/assets/blog/blog2.png",
    url: "",
    date: "Coming Soon",
    slug: ""
  },
  {
    id: 4,
    title: "How Dark Mode Affects the User Experience",
    description: "Coming soon",
    image: "/assets/blog/blog3.png",
    url: "",
    date: "Coming Soon",
    slug: ""
  },
  {
    id: 5,
    title: "The Psychology of Color in Dark Mode Design",
    description: "Coming soon",
    image: "/assets/blog/blog4.png",
    url: "",
    date: "Coming Soon",
    slug: ""
  },
  {
    id: 6,
    title: "User Preferences: Why Do Some People Prefer Dark Mode ?",
    description: "Coming soon",
    image: "/assets/blog/blog5.png",
    url: "",
    date: "Coming Soon",
    slug: ""
  }
] 