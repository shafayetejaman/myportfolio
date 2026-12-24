export const projects = [
    {
        title: "File Finder",
        description:
            "A fuzzy file finder overlay for the Omarchy shell with live previews of text, images, pdfs and videos, type filter tabs, inline fd flags and an event driven cached index. Uses fd, fzf cli tool with LRU caching and scoring filters.",
        tech: ["Qt", "JavaScript", "fd", "fzf", "Linux"],
        links: [
            {
                label: "GitHub repo",
                icon: "github",
                href: "https://github.com/shafayetejaman/shafayet.finder",
            },
        ],
    },
    {
        title: "HTTP Server From Scratch",
        description:
            "An HTTP server that parses raw TCP requests and builds responses without any HTTP library. Includes custom header parsing, request and response packages, and automated tests.",
        tech: ["Go", "Testify", "httpbin.org API"],
        links: [
            {
                label: "GitHub repo",
                icon: "github",
                href: "https://github.com/shafayetejaman/HTTP-Server-From-Scratch",
            },
        ],
    },
]
