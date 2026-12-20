fetch("https://apis.scrimba.com/jsonplaceholder/posts")
    .then(res => res.json())
    .then(data => {
        const postsArr = data.slice(0, 5)
        let html = ""
        for (let post of postsArr) {
            html += `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <hr />
            `
        }
        document.getElementById("blog-list").innerHTML = html
    })

/**
 Challenge:
 
 * Listen for the "submit" event on the form (which will happen when the button is clicked)
    * (Don't forget to preventDefault on the form so it doesn't refresh your page. Google "form preventDefault" if you're not sure what I'm talking about)
 * Combine the title value and body value into an object (with a "title" property and "body" property)
 * Log the object to the console

*/

document.getElementById("new-post").addEventListener("submit", function(e) {
    e.preventDefault()
    const postTitle = document.getElementById("post-title").value
    const postBody = document.getElementById("post-body").value
    const data = {
        title: postTitle,
        body: postBody
    }
    console.log(data)
     /**
     * Challenge: Update the DOM with the new blog entry
     */
    fetch('https://apis.scrimba.com/jsonplaceholder/posts', {
        'method': "POST",
        'body': JSON.stringify(data),
        'headers': {
            'Content-Type': 'application/json'
        }
    })
        .then(res => res.json())
        .then(data => {
            const newPost = {
                title: data.title,
                body: data.body
            }
            const newPostItem = `
                <h3>${data.title}</h3>
                <p>${data.body}</p>
                <hr />
            `
            document.getElementById("blog-list").innerHTML += newPostItem

        })
})