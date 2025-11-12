import React from 'react';
import styles from '../styles/Footer.module.css';

const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <p>&copy; {new Date().getFullYear()} Inmobiplus. Todos los derechos reservados.</p>
                <nav>
                    <ul>
                        <li><a href="/about">Acerca de</a></li>
                        <li><a href="/contact">Contacto</a></li>
                        <li><a href="/privacy">Política de privacidad</a></li>
                    </ul>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;