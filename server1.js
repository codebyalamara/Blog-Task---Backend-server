
const http = require('http')
const PORT = 3000;

const blogs = [
    {
        id: 1,
        title: "Node JS",
        author: "Jhon Doe",
        content: "Node.js is a cross-platform, open-source JavaScript runtime environment."
    },
    {
        id: 2,
        title: "Angular",
        author: "May Doe",
        content: "Angular is a TypeScript-based front-end framework."
    }
]

/*
const server = http.createServer((req, res) => {
    if(req.method == "GET" && req.url === "/blogs"){
        res.writaHead(200, {
            "Content-type" : "application/json"
        })
        res.end(JSON.stringify(blogs))
    }

})
*/

const server = http.createServer((req,res) => {
    if(req.method === "GET" && req.url.startsWith('/blogs/')){
        // /blogs/1 >> ['','blogs', '1']
        let id = req.url.split('/')[2] // string
        const blog = blogs.find(b => b.id == id)
        if (blog) {
            res.writeHead(200, {
                "Content-type": "application/json"
            })
            res.end(JSON.stringify(blog))
        }
    }
})


server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})


