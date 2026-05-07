import './App.css';

function App() {
  return (
    <div>
      <header className="navbar">
        <h1>Educar para Transformar</h1>
        <nav>
          <a href="#quienes">Quiénes somos</a>
          <a href="#niveles">Niveles Educativos</a>
          <a href="#bienestar">Bienestar</a>
          <a href="#noticias">Noticias</a>
          <a href="#contacto">Contacto</a>
          <a href="#empleo">Empleo</a>
          <a href="#inscripcion" className="btn-inscripcion">Inscribirse</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Inspiramos, desafiamos y empoderamos a todos nuestros alumnos</h2>
        <p>a ser miembros comprometidos y éticos de una comunidad global</p>
        <a href="#inscripcion" className="btn-hero">Solicitar inscripción</a>
      </section>

      <section id="quienes" className="seccion">
        <h2>Quiénes Somos</h2>
        <p>Somos una institución educativa privada de alta calidad ubicada en las afueras de Resistencia, Chaco. Iniciamos actividades en marzo de 2027 con jornada extendida en los niveles Inicial, Primario y Secundario.</p>
      </section>

      <section id="niveles" className="seccion gris">
        <h2>Niveles Educativos</h2>
        <div className="cards">
          <div className="card"><h3>Nivel Inicial</h3><p>Educación temprana con jornada extendida y actividades lúdicas.</p></div>
          <div className="card"><h3>Nivel Primario</h3><p>Formación integral con inglés, deporte y apoyo estudiantil.</p></div>
          <div className="card"><h3>Nivel Secundario</h3><p>Preparación académica y orientación para el futuro profesional.</p></div>
        </div>
      </section>

      <section id="bienestar" className="seccion">
        <h2>Bienestar Estudiantil</h2>
        <h3>Idiomas</h3>
        <p>Inglés · Portugués · Francés</p>
        <h3>Deportes</h3>
        <p>Atletismo · Natación · Fútbol · Artes Marciales · Vóleibol · Danza · Básquet · Ajedrez</p>
        <h3>Instalaciones</h3>
        <p>Pileta de natación · Canchas de fútbol · Gimnasio cubierto · Pista de atletismo · Laboratorios · Comedor · Enfermería</p>
      </section>

      <section id="noticias" className="seccion gris">
        <h2>Noticias</h2>
        <div className="cards">
          <div className="card"><h3>Inscripciones 2027 abiertas</h3><p>Ya podés solicitar tu inscripción para el ciclo lectivo 2027.</p></div>
          <div className="card"><h3>Nuevo laboratorio de computación</h3><p>Equipamos nuestro laboratorio con 30 nuevas computadoras.</p></div>
          <div className="card"><h3>Torneo deportivo interno</h3><p>Se viene el primer torneo inter-niveles de básquet y fútbol.</p></div>
        </div>
      </section>

      <section id="inscripcion" className="seccion">
        <h2>Solicitud de Inscripción</h2>
        <form className="formulario" onSubmit={(e) => { e.preventDefault(); alert('¡Solicitud enviada! Nos contactaremos a la brevedad.'); }}>
          <input type="text" placeholder="Nombre completo del alumno" required />
          <input type="text" placeholder="Nombre del padre/madre/tutor" required />
          <input type="email" placeholder="Correo electrónico" required />
          <input type="tel" placeholder="Teléfono de contacto" required />
          <select required>
            <option value="">Seleccioná el nivel educativo</option>
            <option>Nivel Inicial</option>
            <option>Nivel Primario</option>
            <option>Nivel Secundario</option>
          </select>
          <textarea placeholder="Consultas adicionales (opcional)" rows="4"></textarea>
          <button type="submit">Enviar Solicitud</button>
        </form>
      </section>

      <section id="contacto" className="seccion gris">
        <h2>Contacto</h2>
        <p>📍 Afueras de Resistencia, Chaco</p>
        <p>📧 info@educarparatransformar.edu.ar</p>
        <p>📱 WhatsApp: +54 362 400-0000</p>
        <p>Seguinos en nuestras redes sociales: Instagram · Facebook</p>
      </section>

      <section id="empleo" className="seccion">
        <h2>Empleos</h2>
        <p>¿Querés ser parte de nuestro equipo docente o administrativo? Envianos tu CV a <strong>rrhh@educarparatransformar.edu.ar</strong></p>
      </section>

      <footer className="footer">
        <p>© 2027 Centro Educativo "Educar para Transformar" – Resistencia, Chaco</p>
      </footer>
    </div>
  );
}

export default App;