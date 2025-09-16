export const getBarberos = async () => {
  const response = await fetch('http://localhost:8080/api/barberos');
  const barberos = await response.json();
  return barberos;
};