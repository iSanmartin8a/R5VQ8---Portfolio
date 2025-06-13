import './Footer.css'

function Footer() {

  const onContactClick = () => {
    window.location.href = 'mailto:isanmartin8a@gmail.com?subject=Contacto%20desde%20portfolio';
  }

  return (
    <>
      <div className="footer">
        <div className="footer_left">
          © 2025 - sanmartin8a. Todos los derechos reservados.
        </div>
        <div className="footer_right" onClick={() => onContactClick()}>
          Contacto
        </div>
      </div>
    </>
  )
}

export default Footer  
