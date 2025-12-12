async function buscar(){
  const termo=document.getElementById("searchBox").value;
  const res=await fetch(`/api/search?q=${encodeURIComponent(termo)}`);
  const dados=await res.json();
  const box=document.getElementById("results");
  box.innerHTML="";
  dados.forEach(item=>{
    box.innerHTML+=`
      <div class="card">
        <img src="${item.thumbnail}">
        <div>
          <b>${item.title}</b><br>
          Preço: R$ ${item.price}<br>
          <a href="${item.link}" target="_blank">Ver oferta</a>
        </div>
      </div>`;
  });
}