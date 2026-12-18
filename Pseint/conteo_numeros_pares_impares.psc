Algoritmo CONTEO_NUMEROS_PARES_IMPARES
	Definir Inicio, final, num, pares, impares Como Entero
	pares <- 0
	impares <- 0
	Escribir 'Número inicial'
	Leer Inicio
	Escribir 'Número final'
	Leer final
	Escribir '**************************'
	Escribir 'Conteo de números'
	Para num<-Inicio Hasta final Hacer
		Escribir num
		Si num MOD 2=0 Entonces
			pares <- pares+1
		SiNo
			impares <- impares+1
		FinSi
	FinPara
	Escribir '**************************'
	Escribir '__________________________'
	Escribir 'Cantidad de pares:   ', pares
	Escribir 'Cantidad de impares: ', impares
	Escribir '__________________________'
FinAlgoritmo
