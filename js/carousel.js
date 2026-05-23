//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {

    constructor(imagem, texto, link) {

        this.imagem = imagem;
        this.texto = texto;
        this.link = link;

    }

    static Start(arr) {

        if (arr) {

            if (arr.length > 0) {

                Carousel._arr = arr;
                Carousel._sequence = 0;
                Carousel._size = arr.length;

                Carousel.Show();

                Carousel._interval = setInterval(function () {

                    Carousel.Next();

                }, 5000);

            }

        } else {

            throw "Method Start need a Array Variable.";

        }

    }

    static Show() {

        let current =
            Carousel._arr[Carousel._sequence];

        let carousel =
            document.getElementById("carousel");

        carousel.classList.add("fade");

        setTimeout(function () {

            document.getElementById("carousel").innerHTML =

                '<a href="' + current.link + '">' +
                '<img src="img/' + current.imagem + '" alt="">' +
                '</a>';

            document.getElementById("carousel-title").innerHTML =
                current.texto;

            carousel.classList.remove("fade");

        }, 300);

    }

    static Next() {

        Carousel._sequence++;

        if (Carousel._sequence >= Carousel._size) {

            Carousel._sequence = 0;

        }

        Carousel.Show();

    }

}

document.addEventListener("DOMContentLoaded", function () {

    carouselArr.push(
        new Carousel(
            "imagem_1.jpg",
            "Esta é a nova Ranger Ford 2022. Verifique novidades.",
            "lancamento.html"
        )
    );

    carouselArr.push(
        new Carousel(
            "imagem_2.jpg",
            "Ford: A Nossa História",
            "lancamento.html"
        )
    );

    carouselArr.push(
        new Carousel(
            "imagem_3.jpg",
            "Nova Ford Bronco Sport 2022",
            "lancamento.html"
        )
    );

    Carousel.Start(carouselArr);

    document.getElementById("direita")
        .addEventListener("click", function () {

            clearInterval(Carousel._interval);

            Carousel.Next();

        });

    document.getElementById("esquerda")
        .addEventListener("click", function () {

            clearInterval(Carousel._interval);

            Carousel._sequence--;

            if (Carousel._sequence < 0) {

                Carousel._sequence =
                    Carousel._size - 1;

            }

            Carousel.Show();

        });

});