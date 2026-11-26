//esta hecho a mano no es ia
console.log("------ejercicio 1-----------")
//objeto
const persona = {
    nombre:"ana",
    edad:28,
    trabajo:"ingenieria"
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
    if(clave==="apelldo"){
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

console.log("------ejercicio 4-----------")
//plantilla coche
function car(name,model,year){
    this.name=name;
    this.model=model;
    this.year=year;
}
//uso de plantilla para coche
const coche1= new car("toyota","corolla",2024);
console.log(coche1);
console.log("------ejercicio 5-----------")