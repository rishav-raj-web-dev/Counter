

    let span = document.querySelector("span")
    let button = document.querySelector("button")
    let reset = document.querySelector("#reset")

    let count = localStorage.getItem("counted") || 0;

    span.innerHTML = count;

    button.addEventListener("click", fun)

    function fun(press){
        count++;
        span.innerHTML = count;
        localStorage.setItem("counted", count);
    }

    reset.addEventListener("click", done)

    function done(press){
        span.innerHTML = 0 ; 
        count = 0;
        localStorage.clear();   
    }
