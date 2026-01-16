import React, { useState } from 'react';
import {Link} from 'react-scroll';
import JoinWithMe from '../JoinWithMe/JoinWithMe';
import "./Header.css";

const Header = () => {
    const [showModal, setShowModal] = useState(false);

    return (
        <div className="header">
            <div className="header__left">
                <h1>Develop<span>er</span></h1>
            </div>
            <div className="header__right">
                <Link to="about" smooth={true} duration={500}>
                <h4>
                    About me
                </h4>
                </Link>
                <Link to="Skills" smooth={true} duration={500} offset={-270}>
                <h4>
                    Skills
                </h4>
                </Link>
                <Link to="Projects" smooth={true} duration={500} offset={-270}>
                <h4>
                    Projects
                </h4>
                </Link>
                <Link to="Experience" smooth={true} duration={500}>
                <h4>
                    Experience
                </h4>
                </Link>
                <Link to="Contact" smooth={true} duration={500}>
                <h4>
                    Contact
                </h4>
                </Link>
                <h4 className="header__rightButton" onClick={() => setShowModal(true)}>Join with Me</h4>
            </div>
            {showModal && <JoinWithMe onClose={() => setShowModal(false)} />}
        </div>
    )
}

export default Header