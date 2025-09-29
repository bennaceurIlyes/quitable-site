const btn = document.getElementById("btn");
const card = document.getElementById("card") ; 
 async function gen(){
     try {
    let qiut = await fetch("https://api.quotable.io/random");
    if (!qiut.ok) throw Error("Sorry, try again");

    let data = await qiut.json();

    // Clear old content before adding new
    card.innerHTML = "";

    const H = document.createElement("h2");
    const g = document.createElement("p");

    H.textContent = `"${data.content}"`; 
    g.textContent = `— ${data.author}`;

    card.appendChild(H);
    card.appendChild(g);
  } catch (error) {
    card.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}
 