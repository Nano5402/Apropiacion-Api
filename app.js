// Parte 1: Solicitudes de consulta (GET)

// Solicitud 1
fetch('http://localhost:3000/users')
      .then(response => response.json())
      .then(json => console.log(json))

// Solicitud 2
fetch('http://localhost:3000/users/1')
      .then(response => response.json())
      .then(json => console.log(json))

// Solicitud 3
fetch('http://localhost:3000/posts?userId=3')
      .then(response => response.json())
      .then(json => console.log(json))

// Parte 2: Creación de información (POST)

// Soliitud 4
fetch("http://localhost:3000/posts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    userId: 2, // Carlos Gómez
    title: "Nuevo",
    body: "Ola me llamo Carlitos"
  })
})
.then(response => response.json())
.then(json => console.log(json));

// Solicitud 5
fetch("http://localhost:3000/comments", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    postId: 2, // Post "HTTP y la web"
    name: "Comentario nuevo",
    body: "Viva la programacion :D!."
  })
})
.then(response => response.json())
.then(json => console.log(json));

// Parte 3: Actualización de información (PUT y PATCH)

// Solicitud 6
fetch("http://localhost:3000/posts/6", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    id: 6,
    userId: 6,
    title: "Arreglo con PUT",
    body: "Esto es un PUT"
  })
})
.then(response => response.json())
.then(json => console.log(json));

// Solicitud 7
fetch("http://localhost:3000/posts/3", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    title: "Arreglo con PATCH",
    body: "Esto es un PATCH"
  })
})
.then(response => response.json())
.then(json => console.log(json));

// Parte 4: Eliminación de información (DELETE)

// Solicitud 8
// fetch("http://localhost:3000/posts/2", {
//   method: "DELETE"
// })
// .then(response => response.json())
// .then(json => console.log(json));

// Parte 5: Análisis y verificación de respuestas

// Solicitud 9
fetch("http://localhost:3000/posts/4")
.then(response => response.json())
.then(json => console.log(json));

// Solicitud 10
fetch("http://localhost:3000/posts")
.then(response => response.json())
.then(json => console.log(json));

//