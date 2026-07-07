let buton = document.getElementById("toplaBtn");
let buton2 = document.getElementById("cikarBtn");
let buton3 = document.getElementById("carpBtn");
let buton4 = document.getElementById("bolBtn");
let sonuc = document.getElementById("sonuc");

buton.addEventListener("click", function() { 
let sayi1 = Number(document.getElementById("sayi1").value);
let sayi2 = Number(document.getElementById("sayi2").value);

sonuc.textContent = ("Sonuç:" + (sayi1 + sayi2));


console.log(sayi1);
console.log(sayi2);


});

buton2.addEventListener("click", function() {

    let sayi1 = Number(document.getElementById("sayi1").value);
    let sayi2 = Number(document.getElementById("sayi2").value);

    sonuc.textContent = ("Sonuç:" + (sayi1 - sayi2));

    console.log(sayi1);
    console.log(sayi2); });


buton3.addEventListener("click", function() {

    let sayi1 = Number(document.getElementById("sayi1").value);
    let sayi2 = Number(document.getElementById("sayi2").value);         

    sonuc.textContent = ("Sonuç:" + (sayi1 * sayi2));

    console.log(sayi1);
    console.log(sayi2); });


buton4.addEventListener("click", function() {

    let sayi1 = Number(document.getElementById("sayi1").value);
    let sayi2 = Number(document.getElementById("sayi2").value); 
    

    if (sayi1 == 0 && sayi2 == 0)
        {
        sonuc.textContent = ("sfırdan farklı deger giriniz");
        return;
        }
    if(!sayi1 && !sayi2) {
        sonuc.textContent = ("Lütfen sayı giriniz!");
        return;
    }
    
    if(!sayi1 || !sayi2)
         {
        sonuc.textContent = ("Sıfıra bölünemez!");
        return;
    }
   
    sonuc.textContent = ("Sonuç:" + (sayi1 / sayi2));

    console.log(sayi1);
    console.log(sayi2); });
