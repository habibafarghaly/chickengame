//* HTML elemets
var spaceship = document.querySelector('.spaceship');
var chickenContainer = document.querySelector('#chickenContainer');

//! APP variables
// functions
for(var i=0; i<= 48; i++){
    chickenContainer.innerHTML += `<img src="./css/images/chicken.webp" class="chicken p-3" alt="">
`
}
// events
document.addEventListener('mousemove', function(e){
    // to let the spaceship follows the mouse
    spaceship.style.left= `${e.clientX}px`;
    spaceship.style.top= `${e.clientY}px`;

    
    leftPosition = e.clientX;
    topPosition = e.clientY;
});


document.addEventListener("keydown", function(e){
    switch(e.code){
        case "ArrowRight":
            leftPosition += 50;
            spaceship.style.left= `&{leftPosition}px`;
            break;

        case "ArrowLeft":
                leftPosition -= 50;
                spaceship.style.left= `&{rightPosition}px`;
                break;

        case "ArrowUp":
            topPosition -= 50;
            spaceship.style.top=`&{topPosition}px`;
            break;

        case "ArrowDown":
            topPosition += 50;
            spaceship.style.top=`&{topPosition}px`;
            break;
            

    }
})
