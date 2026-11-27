//esta hecho a mano no es ia
//bloques añadidos en 4 y 7 para que no me de conflicto
console.log("------ejercicio 1-----------")
//objeto
const persona = {
    nombre:"ana",
    edad:28,
    trabajo:"ingeniera"
}
//mostramos
console.log(persona.nombre);
console.log(persona.edad);
//añadimos y borramos
persona.pais="españa"
delete persona.trabajo
//enseñamos final
console.log(persona)
console.log (persona["edad"])
console.log("------ejercicio 2-----------")
//comprobamos el nombre
let comprobacionnombre=false;
Object.keys(persona).forEach(clave=>{
    if(clave==="nombre"){
        comprobacionnombre=true;
    }
});
console.log("el nombre existe?",comprobacionnombre)
//comprobamos el apellido
let comprobacionapellido=false;
Object.keys(persona).forEach(clave=>{
    if(clave==="apellido"){
        comprobacionnombre=true;
    }
});
console.log("el apellido existe?",comprobacionapellido)
//recorremos el objeto mostrando primero el nombre y luego el valor
Object.keys(persona).forEach(clave=>{
        console.log(clave +":"+persona[clave]);
})
console.log("------ejercicio 3-----------")
//nueva constante
const usuario1 = {
    nombre: "Ana",
    edad: 28,
    email: "ana@gmail.com"
};
//apuntando al usuario 1
const usuario2=usuario1;
//cambiando el nombre usuario 2 por ende el 1
usuario2.nombre="paco";
console.log(usuario1["nombre"])
//creamos un clon
const clon=Object.assign({},usuario1);
//cambiamos nombre
clon.nombre="clemente";
//mostramos los dos y vemos que solo se modifica clon por que es una copia
//no señala a usuario 1
console.log("usuario1",usuario1)
console.log("clon",clon);

console.log("------ejercicio 4-----------");{
//plantilla coche
function car(name,model,year){
    this.name=name;
    this.model=model;
    this.year=year;
}
//uso de plantilla para coche
const coche1= new car("toyota","corolla",2024);
console.log(coche1);
}
console.log("------ejercicio 5-----------")
const id = Symbol("id");
const empleado = {
    nombre: "Ana",
    puesto: "Ingeniera",
    [id]: 12345
};
//no sale symbol por que for in no lo recoge
console.log(empleado[id])
for(let clave in  empleado){
    console.log(clave)
}
console.log("------ejercicio 6-----------")
const cuentaBancaria ={
    saldo:1000,
    //convertimos todo en texto
    toString(){
        return `saldo: ${this.saldo} €`
    }
};
console.log(cuentaBancaria.toString())

console.log("------ejercicio 7-----------");{
//creamos la clase vehicle definiendo el nombre
class vehicle{

    constructor(name){
        this.name=name;
    }
    move(){
        console.log(`${this.name} se esta moviendo`)
    }
}
//hacemos que car sea hijo de vehicle
//cons super llamamos a una variable de arriba(vehicle)
class car extends vehicle{
    constructor(name,model){
        super(name);
        this.model=model;
    }
    //sustituimos el metodo move
    move(){
        console.log(`${this.name} is rolling out`)
    }
    info(){
        console.log(`Nombre: ${this.name}`);
        console.log(`Modelo: ${this.model}`);
    }   
}
//pruebas
const myCar = new car("toyota","BZ4X");
myCar.move();
myCar.info();
}
console.log("------ejercicio 8-----------")
//creamos la clase cajaFuerte
class cajaFuerte{
    //codigo en privado
    #codigo;
    constructor(propietario,codigoInicial){
        this.propietario = propietario;
        this.#codigo = codigoInicial;
    }
    vercodigo(){
        return this.#codigo;
    }
    //cambiamos el codigo
    cambiarcodigo(nuevocodigo){
        if(nuevocodigo>=1000 && nuevocodigo<=9999){
            this.#codigo=nuevocodigo;
            console.log("codigo cambiado")
        }else{
            console.log("el codigo debe tener 4 digitos")
        }
    }
    
}
//pruebas llamando al objeto
const miCaja = new cajaFuerte("Ana",1234);
console.log(miCaja.vercodigo());
miCaja.cambiarcodigo(5678);
console.log(miCaja.vercodigo());
