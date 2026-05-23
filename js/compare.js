
//car
let carArr = [];

class Car {
   

    constructor(nome, preco, alturaCacamba, alturaVeiculo, alturaSolo, capacidadeCarga, motor, potencia, volumeCacamba, roda, image){  this.nome = nome;
        this.preco = preco;
        this.alturaCacamba = alturaCacamba;
        this.alturaVeiculo = alturaVeiculo;
        this.alturaSolo = alturaSolo;
        this.capacidadeCarga = capacidadeCarga;
        this.motor = motor;
        this.potencia = potencia;
        this.volumeCacamba = volumeCacamba;
        this.roda = roda;
        this.image = image;
       
    }
} 
const carros = [

    new Car(
        "XL Cabine Simples 2.2 Diesel 4X4 MT 2022",
        "R$ 183850",
        "511",
        "1821",
        "232",
        "1234",
        "2.2",
        "160",
        "1420",
        "Aço Estampado 16",
        "img/XL Cabine.jpg"
    ),

    new Car(
        "XLS 2.2 Diesel 4X4 AT 2022",
        "R$ 220690",
        "511",
        "1821",
        "232",
        "1525",
        "2.2",
        "160",
        "1680",
        "Liga Leve 17",
        "img/xls 2.2 diesel.jpg"
    ),

    new Car(
        "Storm 3.2 Diesel 4X4 AT 2022",
        "R$ 222790",
        "511",
        "1821",
        "232",
        "1040",
        "3.2",
        "200",
        "1180",
        "Liga Leve 17",
        "img/storm.jpg"
    )
];


function GetCarArrPosition(arr, carClass) {
    for(let i = 0; i < arr.length; i++){
        if(arr[i].nome  === carClass.nome)
            return i;
    }
    return -1;
}

function SetCarToCompare(el, carClass) {
   
    if(carClass instanceof Car){       
        if(el.checked){

            if(carArr.length >= 2){

                alert("Selecione apenas 2 carros.");

                el.checked = false;

                return;
            }

             carArr.push(carClass);
                
            
        } else {   
            let position = GetCarArrPosition(carArr, carClass);

            if(position >= 0){

                carArr.splice(position,1);

          
        } 

    } 
}else {
        throw "You need set a Car Class";
    }
}

function ShowCompare() {
    if(carArr.length < 2) {
        alert("Precisa marcar 2 carros para apresentar a comparação");
        return;
    }

    UpdateCompareTable();
    document.getElementById("compare").style.display = "flex";
}

function HideCompare(){
    document.getElementById("compare").style.display = "none"; 
}

function UpdateCompareTable() {
     for(let i = 0; i < 2; i++){

        let car = carArr[i];

        document.getElementById(`compare_image_${i}`).innerHTML =
            `<img src="${car.image}" width="250">`;

        document.getElementById(`compare_modelo_${i}`).innerText =
            car.nome;

        document.getElementById(`compare_alturacacamba_${i}`).innerText =
            car.alturaCacamba;

        document.getElementById(`compare_alturaveiculo_${i}`).innerText =
            car.alturaVeiculo;

        document.getElementById(`compare_alturasolo_${i}`).innerText =
            car.alturaSolo;

        document.getElementById(`compare_capacidadecarga_${i}`).innerText =
            car.capacidadeCarga;

        document.getElementById(`compare_motor_${i}`).innerText =
            car.motor;

        document.getElementById(`compare_potencia_${i}`).innerText =
            car.potencia;

        document.getElementById(`compare_volumecacamba_${i}`).innerText =
            car.volumeCacamba;

        document.getElementById(`compare_roda_${i}`).innerText =
            car.roda;

       document.getElementById(`compare_preco_${i}`).innerText =
    car.preco.toLocaleString("pt-BR");
    }
    
}

const checkboxes = document.querySelectorAll(".custom-checkbox");


checkboxes.forEach((checkbox, index) => {

    checkbox.addEventListener("change", function(){

        SetCarToCompare(this, carros[index]);

    });
});




