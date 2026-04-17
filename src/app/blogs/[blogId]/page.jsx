const blogs = [
    {
        id: 1,
        title: "Getting Started with React",
        author: "Mehedy Hasan",
        date: "2026-04-10",
        category: "Web Development",
        image: "https://i.ibb.co/0y8FtyF/react-blog.jpg",
        content: "React is a popular JavaScript library for building user interfaces. It allows developers to create reusable components and manage state efficiently...",
        tags: ["React", "JavaScript", "Frontend"],
        readTime: "5 min"
    },
    {
        id: 2,
        title: "Understanding JavaScript Closures",
        author: "Mehedy Hasan",
        date: "2026-04-08",
        category: "Programming",
        image: "https://i.ibb.co/3s9Qq7X/js-blog.jpg",
        content: "Closures are a fundamental concept in JavaScript that allow functions to access variables from an outer scope even after the outer function has executed...",
        tags: ["JavaScript", "Closures", "Programming"],
        readTime: "6 min"
    },
    {
        id: 3,
        title: "Tailwind CSS Tips & Tricks",
        author: "Mehedy Hasan",
        date: "2026-04-05",
        category: "Design",
        image: "https://i.ibb.co/ZYW3VTp/tailwind-blog.jpg",
        content: "Tailwind CSS is a utility-first CSS framework that helps you build modern designs quickly. Here are some useful tips and tricks to improve your workflow...",
        tags: ["CSS", "Tailwind", "UI Design"],
        readTime: "4 min"
    },
    {
        id: 4,
        title: "Deploying Apps with Cloudflare",
        author: "Mehedy Hasan",
        date: "2026-04-02",
        category: "DevOps",
        image: "https://i.ibb.co/5GzXkwq/cloudflare-blog.jpg",
        content: "Cloudflare offers powerful tools for deploying and scaling web applications. Learn how to deploy your app easily using Cloudflare Pages...",
        tags: ["Cloudflare", "Deployment", "DevOps"],
        readTime: "7 min"
    }
];


const BlogDetailPage = async ({ params }) => {
    const { blogId } = await params;
    const blog = blogs.find(blog => blog.id === parseInt(blogId));
    console.log("show me params", blog)
    return (
        <div>
            <h4 className="text-3xl">Blog Detail coming soon</h4>
            {blog && <div>
                <h2 className="text-2xl font-bold mb-2">{blog.title}</h2>
                <p>{blog.content}</p>
            </div>}
        </div>
    );
};

export default BlogDetailPage;