window.addEventListener("DOMContentLoaded", function(){
    const submenu = this.document.querySelectorAll(".submenu")
    
    document.querySelectorAll(".car").forEach(function(cur, i){
        cur.addEventListener("click", function(){
            submenu[i].classList.toggle("open");
           
        })
    })
});


