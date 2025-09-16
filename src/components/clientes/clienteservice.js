


export const getClientes =async() =>{
    const response = await fetch('http://localhost:8080/api/clientes');
    const clientes=await response.json();

 return  clientes;
}
