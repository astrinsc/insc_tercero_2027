/* ============================================================
   PÁGINA DE INICIO · NÚCLEOS Y SITIOS
   Para agregar un sitio, copiá un bloque { ... } dentro de
   "sitios" del núcleo que corresponda y cambiá sus datos.
   - url: dirección del sitio. Puede ser completa
     (https://astrinsc.github.io/...) o una carpeta de este
     mismo repositorio (nucleo4/index.html).
     Si todavía no está listo, dejá url: "" y aparece
     como «Próximamente».
   - actual: el núcleo que se está trabajando ahora (se destaca).
   Separá cada bloque con una coma.
   ============================================================ */
window.SITIO = {
  institucion: "Instituto Nuestra Señora del Carmen",
  nivel: "Nivel Secundario",
  materia: "Educación Tecnológica",
  anio: "3.er año",
  cursos: "A y B",
  ciclo: "2027",
  docente: "Esp. Ing. Astri Edith Andrada Tivani",
  email: "astriandrada@gmail.com",
  actual: "4",

  nucleos: [
    {
      numero: "1",
      titulo: "Núcleo 1",
      descripcion: "",
      sitios: []
    },
    {
      numero: "2",
      titulo: "Núcleo 2",
      descripcion: "",
      sitios: []
    },
    {
      numero: "3",
      titulo: "Núcleo 3",
      descripcion: "",
      sitios: []
    },
    {
      numero: "4",
      titulo: "Soluciones con sentido: innovación para mi comunidad",
      descripcion: "Proyecto tecnológico por fases: un problema real de la comunidad, el diseño de la solución, el prototipo y el uso reflexivo de la inteligencia artificial.",
      sitios: [
        {
          titulo: "Proyectos con sentido · Cuadernillos por fases",
          descripcion: "Teoría, conceptos clave y actividades de las Fases 1 a 4. Cada fase se descarga en Word y se envía por mail.",
          url: "nucleo4/index.html",
          tipo: "Proyecto",
          icono: "🛠️"
        }
      ]
    }
  ]
};
