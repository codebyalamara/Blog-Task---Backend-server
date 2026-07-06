const express = require('express')
const cors = require('cors')

const PORT = 3000

const app = express()

const blogs = [
    {
        id: '1',
        title: "Node JS",
        author: "Jhon Doe",
        content: "Node.js is a cross-platform, open-source JavaScript runtime environment.",
        createdAt: 165165165,
        updatedAt: null
    },
    {
        id: '2',
        title: "Angular",
        author: "May Doe",
        content: "Angular is a TypeScript-based front-end framework.",
        createdAt: 165165165,
        updatedAt: null
    },
    {
        id: '3',
        title: 'MongoDB',
        author: 'Alamara Shaikh',
        content: 'MongoDB is a NoSQL database that stores data in flexible JSON-like documents.',
        createdAt: 165165165,
        updatedAt: null
    },
    {
        id: '4',
        title: 'JavaScript',
        author: 'Alamara Shaikh',
        content: 'JavaScript is a powerful programming language used to create interactive web applications.',
        createdAt: 165165165,
        updatedAt: null
    },
]

app.use(express.json())

app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:4200'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
}))

app.get('/blogs', (req, res) => {
    try {
        res.status(200).json({
            success: true,
            data: blogs
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetch Blogs !!',
            error: error.message
        })
    }
})

app.get('/blogs/:id', (req, res) => {
    try {
        let blogId = req.params.id
        let blog = blogs.find(b => b.id === blogId)

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: `Blog with id ${blogId} not found.`
            })
        }

        res.status(200).json({
            success: true,
            data: blog
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetch Blog !!',
            error: error.message
        })
    }
})

app.post('/blogs', (req, res) => {
    try {
        let { title, content, author } = req.body;
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: 'Title and Content are required !!!'
            })
        }

        let newBlog = {
            id: Date.now().toString(),
            title: title,
            content: content,
            author: author || 'Anonymous',
            createdAt: Date.now(),
            updatedAt: null
        }

        blogs.unshift(newBlog)

        res.status(201).json({
            success: true,
            data: newBlog,
            message: `The blog with id ${newBlog.id} is created successfully !!!`
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error create Blog !!',
            error: error.message
        })
    }
})

// UPDATE BLOG API

app.patch('/blogs/:id', (req, res) => {  //rounds
    try {

        // Blog ID == req.params
        // Updated Obj == req.body

        let blogId = req.params.id;

        const getIndex = blogs.findIndex(b => b.id === blogId);

        if (getIndex === -1) {
            return res.status(404).json({
                success: false,
                message: `Blog with id ${blogId} is not found.`
            });
        }

        let { title, content, author } = req.body;
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: 'Title and Content are required !!!'
            });
        }

        let updatedBlog = {
            ...blogs[getIndex],
            ...req.body,
            updatedAt: Date.now()
        }

        blogs[getIndex] = updatedBlog;

        res.status(200).json({
            success: true,
            data: updatedBlog,
            message: `The blog with id ${updatedBlog.id} is updated successfully !!!`
        });


    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating Blog !!',
            error: error.message
        })
    }
});

// 
app.delete('/blogs/:id', (req, res) => {

    try {

        let blogId = req.params.id

        let getIndex = blogs.findIndex(blog => blog.id === blogId)

        if (getIndex === -1) {
            return res.status(404).json({
                success: false,
                message: `Blog with id ${blogId} not found !!!`
            })
        }
 
        // blog now remove object from BD
        let deletedBlog = blogs.splice(getIndex, 1)

        res.status(200).json({
            success: true,
            data: deletedBlog[0],
            message: 'Blog with id ${blogId} Removed successfully'
        
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Error deleting blog !!!',
            error: error.message
        }) 

    }

})
        
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})