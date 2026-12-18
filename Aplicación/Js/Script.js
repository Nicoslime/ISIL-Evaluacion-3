let cantidad, importe, ganancia, importepromedio = 0;
ganancia = 0;
do{
   cantidad = prompt("Ingrese la cantidad de ventas: ");
     if(cantidad === ''){
        alert('No puedes dejarlo vacio, escribe un número');
    }else if(isNaN(cantidad) || cantidad % 1 != 0){
        alert('La cantidad tiene que ser un número');
    }else if(cantidad <= 0){
        alert('La cantidad debe ser mayor que 0');
    }
}while (cantidad === '' || isNaN(cantidad) || cantidad % 1 != 0 || cantidad <= 0)
for (let i = 0; i < cantidad; i++) {
    do{
       importe = prompt("Ingrese el importe de la venta: ");
         if(importe === ''){
            alert('El importe no puede estar vacio, escribe un número');
        }else if(isNaN(importe)){
            alert('El importe debe ser un número valido');
        }else if(importe <= 0){
            alert('El importe debe ser mayor que 0');
        }
    }while(importe === '' || isNaN(importe) || importe <= 0)
    ganancia = ganancia + Number(importe);
}
importepromedio = (ganancia / cantidad).toFixed(2);
document.writeln("El importe promedio de las ventas es: " + importepromedio + "<br>");
document.writeln('El total de las ventas es: ' + ganancia + "<br>");
document.writeln('El total de ventas es: ' + cantidad + "<br>");