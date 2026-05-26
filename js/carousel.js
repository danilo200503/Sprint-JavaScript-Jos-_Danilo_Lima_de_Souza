//carousel

//Array storage class
let carouselArr=[];


//class Carousel
class Carousel{

  
    constructor(imagem,texto,link){
        this.imagem=imagem;
        this.texto=texto;
        this.link=link;
    }

    static Start(arr){

        if(arr){
            if(arr.length>0){

                Carousel._arr=arr;
                Carousel._sequence=0;
                Carousel._size=arr.length;

                Carousel.Show();

                clearInterval(Carousel._interval);

                
                Carousel._interval=setInterval(function(){

                    Carousel.Next();

                },5000);

            }
        }
    }

   
    static Show(){

        clearTimeout(Carousel._timeout);

        let current=Carousel._arr[Carousel._sequence];

        let carousel=document.getElementById("carousel");

        carousel.classList.add("fade");

        Carousel._timeout=setTimeout(function(){

            document.getElementById("carousel").innerHTML=
            '<a href="'+current.link+'">'+
            '<img src="img/'+current.imagem+'" alt="">'+
            '</a>';

            document.getElementById("carousel-title").innerHTML=current.texto;
           

            carousel.classList.remove("fade");

        },300);

    }

   
    static Next(){

        Carousel._sequence++;

        if(Carousel._sequence>=Carousel._size){

            Carousel._sequence=0;

        }

        Carousel.Show();

    }

}

document.addEventListener("DOMContentLoaded",function(){

    Carousel.Start(carouselArr);

   
    function RestartInterval(){

        clearInterval(Carousel._interval);

        Carousel._interval=setInterval(function(){

            Carousel.Next();

        },5000);

    }

   
    document.getElementById("direita")
    .addEventListener("click",function(){

        RestartInterval();

        Carousel.Next();

    });

    
    document.getElementById("esquerda")
    .addEventListener("click",function(){

        RestartInterval();

        Carousel._sequence--;

        if(Carousel._sequence<0){

            Carousel._sequence=Carousel._size-1;

        }

        Carousel.Show();

    });

});